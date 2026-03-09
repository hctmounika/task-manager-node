# Task Management Microservices System

## Overview

This project implements a **Task Management Backend System** using a **Microservices Architecture**.
Each service is responsible for a specific domain and communicates using **REST APIs and Event Streaming**.

The system supports:

* User management and authentication
* Project and task management
* Real-time notifications
* Analytics and reporting
* Event-driven communication

Technologies used include **Node.js, Express, PostgreSQL, Redis, Apache Kafka, WebSocket, and Docker**.

---

# Architecture

```
                +----------------+
                |   Client App   |
                +--------+-------+
                         |
                         v
        -------------------------------------
        |            REST APIs              |
        -------------------------------------
         |        |        |        |
         v        v        v        v
   User Service  Project   Task   Notification
                  Service  Service   Service
                     |        |
                     v        v
                  PostgreSQL  Redis
                                |
                                v
                           WebSocket
                                |
                                v
                           Real-time
                          Notifications

                    Task Events
                        |
                        v
                     Kafka
                        |
                        v
                 Analytics Service
                        |
                        v
                    PostgreSQL
```

---

# Microservices

## 1. User Service

Handles user management and authentication.

### Responsibilities

* User registration
* User login
* User profile management
* Role assignment

### Endpoints

```
POST /api/users/register
POST /api/users/login
GET  /api/users/:id
PUT  /api/users/:id
POST /api/users/:id/roles
```

### Technologies

* Node.js
* Express
* PostgreSQL
* JWT Authentication

---

## 2. Project Service

Manages projects created by users.

### Responsibilities

* Create project
* Update project
* Retrieve project details
* Manage project members

### Endpoints

```
POST /api/projects
GET  /api/projects/:id
PUT  /api/projects/:id
DELETE /api/projects/:id
```

### Technologies

* Node.js
* Express
* PostgreSQL

---

## 3. Task Service

Handles tasks inside projects.

### Responsibilities

* Create tasks
* Assign tasks to users
* Update task status
* Publish task events to Kafka

### Endpoints

```
POST /api/tasks
GET  /api/tasks/:id
PUT  /api/tasks/:id
DELETE /api/tasks/:id
GET  /api/tasks/user/:userId
```

### Technologies

* Node.js
* Express
* PostgreSQL
* Apache Kafka (producer)

---

## 4. Notification Service

Provides **real-time notifications** to users.

### Responsibilities

* Send notifications
* Fetch notifications by user
* Real-time notification delivery

### Endpoints

```
POST /api/notifications
GET  /api/notifications/user/:userId
```

### Technologies

* Node.js
* Express
* Redis Pub/Sub
* WebSocket

---

## 5. Analytics Service

Processes task events and generates analytics data.

### Responsibilities

* Track task completion statistics
* Analyze user performance
* Monitor project progress

### Endpoints

```
GET /api/analytics/tasks
GET /api/analytics/users
GET /api/analytics/projects
```

### Technologies

* Node.js
* Express
* Apache Kafka (consumer)
* PostgreSQL

---

# Infrastructure Components

## PostgreSQL

Used as the primary database for:

* Users
* Projects
* Tasks
* Analytics data

## Redis

Used for:

* Pub/Sub messag
