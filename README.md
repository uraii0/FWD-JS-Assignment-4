# JS-Assignment 🚀

**Course:** Fundamentals of Web Design (CSE 106)
**Assignment:** Assignment 4

---

## 📌 Overview

This repository contains solutions to all 6 problems from Assignment 4.
All programs are written in **plain JavaScript** using `prompt()` for input and `alert()` for output, as required.

Each problem is implemented in a separate file.

---

## 🧠 Approach & Logic

### 🔹 Question 1: Digit Gatekeeper

* Loop through all numbers from L to R
* Check:

  * Divisible by K
  * No digit '0'
  * Sum of digits is prime
* Count valid numbers

**Time Complexity:** O(N × d)

---

### 🔹 Question 2: Roll-Seed Lock

* Apply transformation exactly 3 times:

  * Even → n/2 + seed
  * Odd → n×3 − seed
* Check:

  * Number is 3-digit
  * Middle digit equals seed

**Time Complexity:** O(1)

---

### 🔹 Question 3: Mirror Corridor

* Try all X from 0 to 100000
* Check:

  * (N + X) is palindrome
  * Divisible by K
* Return smallest valid X

**Time Complexity:** O(100000 × d)

---

### 🔹 Question 4: Fare Calculator

* Apply rules step-by-step:

  * Base fare calculation
  * Late fee
  * Distance bonus
  * Seed adjustment
  * Round up to nearest multiple of 5

**Time Complexity:** O(1)

---

### 🔹 Question 5: Skipping Numbers

* Keep adding numbers from 1 onwards
* Skip numbers divisible by (seed + 2)
* Stop when sum ≥ N

**Time Complexity:** O(m)

---

### 🔹 Question 6: Contest Score Judge

* Compute score = 3a + b − 2c
* Apply constraints:

  * If negative → 0
  * If total attempts > 50 → −10
* Decide PASS / FAIL

**Time Complexity:** O(1)

---

## 👤 Author

**Kashvi Kumar**
**Section-A**
