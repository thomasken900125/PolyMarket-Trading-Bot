import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaderTrade } from '../copy-trading/entities/leader-trade.entity';
import { BotPosition } from '../copy-trading/entities/bot-position.entity';
import { FollowedWallet } from '../followed-wallets/entity/followed-wallet.entity';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([LeaderTrade, BotPosition, FollowedWallet]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
