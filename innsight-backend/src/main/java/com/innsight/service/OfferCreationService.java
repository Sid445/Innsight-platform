package com.innsight.service;

import com.innsight.dto.CreateOfferRequest;
import com.innsight.exception.ConflictException;
import com.innsight.exception.ResourceNotFoundException;
import com.innsight.model.Offer;
import com.innsight.model.OfferStatus;
import com.innsight.model.Property;
import com.innsight.model.User;
import com.innsight.repository.OfferRepository;
import com.innsight.repository.PropertyRepository;
import com.innsight.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Transactional
public class OfferCreationService {

    private final OfferRepository offerRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    public OfferCreationService(
            OfferRepository offerRepository,
            PropertyRepository propertyRepository,
            UserRepository userRepository,
            UserService userService
    ) {
        this.offerRepository = offerRepository;
        this.propertyRepository = propertyRepository;
        this.userRepository = userRepository;
        this.userService = userService;
    }

    public Offer createOffer(CreateOfferRequest req, String email) {

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalStateException("Authenticated user not found"));

        Property property = propertyRepository.findById(req.propertyId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Property not found"));

        if (offerRepository.existsByCustomerAndPropertyAndStatus(
                customer, property, OfferStatus.PENDING)) {
            throw new ConflictException("Active offer already exists");
        }

        Offer offer = new Offer(
                customer,
                property,
                req.offeredAmount(),
                req.remarks()
        );

        try {
            return offerRepository.save(offer);
        } catch (DataIntegrityViolationException ex) {
            // DB unique constraint fallback (race condition protection)
            throw new ConflictException("Active offer already exists");
        }

    }

    public Optional<OfferStatus> getMyOfferStatus(Long propertyId) {

        User customer = userService.getCurrentAuthenticatedUser();

        Property property = propertyRepository.findById(propertyId)
                .orElseThrow(() -> new ResourceNotFoundException("Property not found"));

        return offerRepository
                .findByCustomerAndProperty(customer, property)
                .map(Offer::getStatus);
    }




}

