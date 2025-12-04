package com.example.backend.controller;

import com.example.backend.model.ContactForm;
import com.example.backend.repository.ContactRepo;
import com.example.backend.repository.ContactRepo;
import com.example.backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    @Autowired
    private EmailService emailService;

    @Autowired
    private ContactRepo contactRepo;

    @PostMapping("/contact")
    public ResponseEntity<?> handleContactForm(@RequestBody ContactForm form) {

        if (form.getEmail() == null || form.getEmail().isEmpty() || form.getMessage() == null || form.getMessage().isEmpty()) {
            return ResponseEntity.badRequest().body("Email and message fields are required.");
        }

        try {

            contactRepo.save(form);


            emailService.sendContactEmail(form);

            return ResponseEntity.ok("Message saved and email sent successfully.");
        } catch (Exception e) {
            System.err.println("Error processing contact form: " + e.getMessage());
            e.printStackTrace();

            // Note: If the error is only email-related, you might still want to log the save() success.
            return ResponseEntity.internalServerError().body("Failed to send message.");
        }
    }
}