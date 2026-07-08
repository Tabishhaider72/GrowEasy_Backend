/**
 * Health service containing business logic.
 * @module modules/health/health.service
 */
export class HealthService {
  check() {
    return { status: 'UP', timestamp: new Date() };
  }
}
