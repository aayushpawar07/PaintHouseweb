package com.maapainthouse.service;

import com.maapainthouse.exception.GlobalExceptionHandler.RateLimitExceededException;
import java.time.Instant;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class RateLimiterService {

    private final int maxRequestsPerMinute;
    private final ConcurrentHashMap<String, Deque<Instant>> requestTimestamps = new ConcurrentHashMap<>();

    public RateLimiterService(@Value("${app.rate-limit.enquiry-per-minute:10}") int maxRequestsPerMinute) {
        this.maxRequestsPerMinute = maxRequestsPerMinute;
    }

    public void checkAllowed(String clientKey) {
        Instant cutoff = Instant.now().minusSeconds(60);
        Deque<Instant> timestamps = requestTimestamps.computeIfAbsent(clientKey, k -> new ConcurrentLinkedDeque<>());
        synchronized (timestamps) {
            while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
                timestamps.pollFirst();
            }
            if (timestamps.size() >= maxRequestsPerMinute) {
                throw new RateLimitExceededException("Too many enquiries submitted. Please try again in a minute.");
            }
            timestamps.addLast(Instant.now());
        }
    }
}
