// ============================================
// Health Controller
// ============================================

import { Controller, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import {
  HealthCheck,
  HealthCheckService,
  MemoryHealthIndicator,
  DiskHealthIndicator,
} from "@nestjs/terminus";
import { PrismaHealthIndicator } from "./prisma.health";
import { Public } from "../../common/decorators";

@ApiTags("health")
@Controller("health")
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: PrismaHealthIndicator,
    private memory: MemoryHealthIndicator,
    private disk: DiskHealthIndicator,
  ) {}

  @Get()
  @Public()
  @HealthCheck()
  @ApiOperation({ summary: "Health check endpoint" })
  @ApiResponse({ status: 200, description: "Service is healthy" })
  @ApiResponse({ status: 503, description: "Service is unhealthy" })
  check() {
    return this.health.check([
      // Database health
      () => this.db.isHealthy("database"),

      // Memory health (heap should be less than 200MB)
      () => this.memory.checkHeap("memory_heap", 200 * 1024 * 1024),

      // Disk health (at least 10% free space on root)
      () =>
        this.disk.checkStorage("disk", {
          thresholdPercent: 0.9,
          path: process.platform === "win32" ? "C:\\" : "/",
        }),
    ]);
  }

  @Get("ping")
  @Public()
  @ApiOperation({ summary: "Simple ping endpoint" })
  @ApiResponse({ status: 200, description: "Pong" })
  ping() {
    return { status: "ok", timestamp: new Date().toISOString() };
  }
}
