```mermaid
classDiagram
    User <|-- Customer
    User <|-- Captain
    Vehicle <|-- Bike
    Vehicle <|-- Auto
    Vehicle <|-- Cab
    Cab <|-- CabEconomy
    Cab <|-- CabPremium
    Payable <|.. AbstractPayment
    AbstractPayment <|-- UpiPayment
    AbstractPayment <|-- CashPayment
    AbstractPayment <|-- WalletPayment
    Notifier <|.. PushNotifier
    Notifier <|.. SmsNotifier
    Notifier <|.. WhatsAppNotifier
    Captain *-- Vehicle
    Ride o-- Captain
    Ride --> RideRequest
    RideRequest o-- Customer
    Ride --> FareReceipt
    Customer --> OutstandingFee
    RideService --> MatchingService
    RideService --> FareService
    RideService --> PaymentService
    RideService --> CaptainService
    RideService o-- Notifier
    RideService --> Ride
    PaymentService --> Payable
    PaymentService --> EarningsService
    RatingService --> CaptainService
```
