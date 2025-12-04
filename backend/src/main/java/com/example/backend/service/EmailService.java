package com.example.backend.service;

import com.example.backend.model.ContactForm;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;


    private final String recipientEmail = "ankitupadhyay1051@gmail.com";

    public void sendContactEmail(ContactForm form) {
        SimpleMailMessage mailMessage = new SimpleMailMessage();

        mailMessage.setTo(recipientEmail);


        String subject = form.getSubject() != null && !form.getSubject().isEmpty()
                ? "Portfolio Contact: " + form.getSubject()
                : "New Portfolio Message";
        mailMessage.setSubject(subject);

        // Construct the email body with all form details
        String emailBody = String.format(
                "New Message received:\n\nFrom: %s\nEmail: %s\nSubject: %s\n\nMessage:\n%s",
                form.getName(),
                form.getEmail(),
                form.getSubject(),
                form.getMessage()
        );
        mailMessage.setText(emailBody);


        mailMessage.setReplyTo(form.getEmail());

        mailSender.send(mailMessage);
    }
}