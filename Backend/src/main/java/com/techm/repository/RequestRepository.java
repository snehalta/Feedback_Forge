package com.techm.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.techm.entity.Request;

@Repository
public interface RequestRepository extends JpaRepository<Request, Long> {
	List<Request> findByUser_UserId(Long userId);
}
