
export enum GameCategory {
  LUDO = 'Ludo King',
  CARROM = 'Carrom King',
  FREEFIRE = 'Free Fire',
}

export enum MatchType {
  SOLO = 'Solo',
  DUO = 'Duo',
}

export enum TransactionStatus {
  PENDING = 'Pending',
  SUCCESSFUL = 'Successful',
  FAILED = 'Failed',
}

export enum TransactionType {
  DEPOSIT = 'Deposit',
  WITHDRAWAL = 'Withdrawal',
  TRANSFER = 'Transfer',
  JOIN_FEE = 'Join Fee',
  WINNING = 'Winning',
  REFERRAL_BONUS = 'Referral Bonus',
}

export enum PaymentMethod {
  BKASH = 'bKash',
  NAGAD = 'Nagad',
  ROCKET = 'Rocket',
}

export interface User {
  id: string;
  username: string;
  phone: string;
  passwordHash: string;
  isAdmin: boolean;
  mainBalance: number;
  winningBalance: number;
  isBanned: boolean;
  referralCode: string;
}

export interface Match {
  id: string;
  title: string;
  gameCategory: GameCategory;
  datetime: string;
  type: MatchType;
  map?: string;
  entryFee: number;
  winningPrize: number;
  maxPlayers: 2 | 4 | 8 | 16;
  players: { userId: string; gameName: string; gameId?: string }[];
  roomCode?: string;
  roomPassword?: string;
  imageUrl: string;
  winner?: { userId: string; prize: number };
  status: 'upcoming' | 'ongoing' | 'finished';
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  method?: PaymentMethod;
  amount: number;
  charge?: number;
  status: TransactionStatus;
  timestamp: string;
  fromNumber?: string;
  toNumber?: string;
  transactionId?: string;
}

export interface Banner {
  id:string;
  imageUrl: string;
}

export interface Notification {
  id: string;
  type: 'marquee' | 'popup' | 'sms';
  content: string;
  timestamp: string;
}

export interface PaymentGateway {
  method: PaymentMethod;
  iconUrl: string;
  accountNumber: string;
}

export interface ScreenshotSubmission {
    id: string;
    userId: string;
    username: string;
    roomCode: string;
    imageUrl: string;
    timestamp: string;
}

export interface GameCategoryStyle {
    category: GameCategory;
    imageUrl: string;
}
