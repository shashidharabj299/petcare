package com.petcare.petcare_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "pets")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String species;
    private String breed;
    private Integer age;
    private String gender;
    private Double weight;

    private String allergies;       // e.g. "None" or "Pollen, Chicken"
    private Boolean vaccinated;     // simple yes/no for now

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;
}