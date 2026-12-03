export const TelescopeStatus = Object.freeze({
  AVAILABLE: "Available",
  UNDER_MAINTENANCE: "Under maintenance",
  INACTIVE: "Inactive",
});

export const BookingStatus = Object.freeze({
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  CANCELLED: "Cancelled",
});

export const ObservationStatus = Object.freeze({
  SCHEDULED: "Scheduled",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
});

export const BookingType = Object.freeze({
  RESEARCH: "Research",
  PUBLIC_SESSION: "Public session",
});

export const ObjectType = Object.freeze({
  STAR: "Star",
  PLANET: "Planet",
  NEBULA: "Nebula",
  GALAXY: "Galaxy",
  CLUSTER: "Cluster",
});
