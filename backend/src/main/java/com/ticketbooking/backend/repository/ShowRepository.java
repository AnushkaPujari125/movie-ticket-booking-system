
package com.ticketbooking.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ticketbooking.backend.entity.Show;

public interface ShowRepository extends JpaRepository<Show, Long> {

}