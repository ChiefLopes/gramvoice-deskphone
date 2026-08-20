# GramVoice Deskphone — Frontend

Customer-facing web application for purchasing IP phones, managing devices, and viewing call analytics.

## Tech Stack

| Component | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| State Management | React Query (TanStack Query) |
| Forms | React Hook Form + Zod |
| Auth | NextAuth.js or custom JWT |
| Charts | Recharts |
| Icons | Lucide React |

## Project Structure

```
deskphone-frontend/
├── app/
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page
│   ├── (auth)/
│   │   ├── login/page.tsx            # Login page
│   │   ├── register/page.tsx         # Registration page
│   │   └── layout.tsx                # Auth layout
│   ├── (dashboard)/
│   │   ├── layout.tsx                # Dashboard layout (sidebar)
│   │   ├── dashboard/page.tsx        # Overview/home
│   │   ├── phones/
│   │   │   ├── page.tsx              # My phones list
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # Phone detail
│   │   │       ├── calls/page.tsx    # Call logs
│   │   │       └── settings/page.tsx # Phone settings (caller ID, DND, etc.)
│   │   ├── orders/
│   │   │   ├── page.tsx              # Order history
│   │   │   └── [id]/page.tsx         # Order detail + tracking
│   │   ├── billing/
│   │   │   └── page.tsx              # Billing & subscriptions
│   │   └── account/
│   │       └── page.tsx              # Account settings
│   ├── store/
│   │   ├── page.tsx                  # Browse phones + DIDs
│   │   └── checkout/page.tsx         # Checkout flow
│   └── admin/                        # Admin panel (role-gated)
│       ├── layout.tsx
│       ├── customers/page.tsx
│       ├── orders/page.tsx
│       ├── inventory/
│       │   ├── phones/page.tsx
│       │   └── dids/page.tsx
│       └── fulfillment/page.tsx
├── components/
│   ├── ui/                           # shadcn/ui components
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── phones/
│   │   ├── PhoneCard.tsx
│   │   ├── PhoneStatus.tsx
│   │   ├── CallerIdForm.tsx
│   │   ├── DndToggle.tsx
│   │   ├── ForwardForm.tsx
│   │   └── PhoneDetails.tsx
│   ├── orders/
│   │   ├── OrderCard.tsx
│   │   ├── OrderTimeline.tsx
│   │   └── CheckoutForm.tsx
│   ├── calls/
│   │   ├── CallLogTable.tsx
│   │   ├── CallStats.tsx
│   │   └── CallChart.tsx
│   ├── store/
│   │   ├── PhoneModelCard.tsx
│   │   ├── DidNumberSelector.tsx
│   │   └── CartSummary.tsx
│   └── shared/
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── Pagination.tsx
│       └── StatusBadge.tsx
├── lib/
│   ├── api.ts                        # API client
│   ├── auth.ts                       # Auth utilities
│   ├── hooks/
│   │   ├── usePhones.ts
│   │   ├── useOrders.ts
│   │   ├── useCallLogs.ts
│   │   └── useCallerId.ts
│   └── utils.ts
├── types/
│   ├── phone.ts
│   ├── order.ts
│   ├── call.ts
│   └── auth.ts
├── public/
│   └── images/
│       ├── phones/                   # Phone model images
│       └── logo.svg
├── tailwind.config.ts
├── next.config.js
├── package.json
└── tsconfig.json
```

## Pages & Features

### Landing Page (`/`)

```
┌─────────────────────────────────────────────────┐
│  GramVoice Deskphone              [Login] [Sign Up] │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │                                             │  │
│  │    Get a Business Phone Number              │  │
│  │    in Minutes. No Setup Required.           │  │
│  │                                             │  │
│  │    ✅ Pick a DID number                     │  │
│  │    ✅ Choose your IP phone                  │  │
│  │    ✅ We ship it pre-configured             │  │
│  │    ✅ Plug in and start calling             │  │
│  │                                             │  │
│  │    [Browse Phones →]                        │  │
│  │                                             │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │  Yealink  │ │Grandstream│ │  Polycom  │          │
│  │  T31P     │ │  GRP2602  │ │  VVX 250  │          │
│  │  ₦25,000  │ │  ₦30,000  │ │  ₦35,000  │          │
│  │  [Select]  │ │  [Select]  │ │  [Select]  │          │
│  └──────────┘ └──────────┘ └──────────┘          │
└─────────────────────────────────────────────────┘
```

### Dashboard (`/dashboard`)

```
┌─────────────────────────────────────────────────┐
│  Dashboard                                        │
│                                                   │
│  Welcome back, John!                              │
│                                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │  📞 2    │ │  📱 1    │ │ 📊 156   │          │
│  │  Active  │ │  DIDs    │ │ Calls/Mo  │          │
│  │  Phones  │ │          │ │           │          │
│  └──────────┘ └──────────┘ └──────────┘          │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Active Phones                              │  │
│  │                                             │  │
│  │  🟢 Yealink T31P — Ext: 1006 — DID: +234… │  │
│  │     Status: Registered    [View Details]    │  │
│  │                                             │  │
│  │  🟡 Grandstream GRP2602 — Ext: 1007 — +234…│  │
│  │     Status: Offline       [View Details]    │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Recent Calls                               │  │
│  │                                             │  │
│  │  📞 Inbound  +234809991234  3:05  10:30 AM │  │
│  │  📞 Outbound +234801111234  1:22  10:25 AM │  │
│  │  📞 Missed   +234805551234  —     10:15 AM │  │
│  │                                             │  │
│  │  [View All Calls →]                         │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Phone Settings (`/dashboard/phones/[id]/settings`)

```
┌─────────────────────────────────────────────────┐
│  Phone Settings — Yealink T31P                   │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Caller ID                                  │  │
│  │                                             │  │
│  │  Current: +234 801 234 5678                │  │
│  │                                             │  │
│  │  [Change Number]                            │  │
│  │                                             │  │
│  │  Select from your DIDs:                     │  │
│  │  ○ +234 801 234 5678 (current)             │  │
│  │  ○ +234 801 234 5679                       │  │
│  │  ○ +234 801 234 5680                       │  │
│  │                                             │  │
│  │  [Save Changes]                             │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Do Not Disturb                             │  │
│  │                                             │  │
│  │  [🟢 Enabled]  All incoming calls rejected  │  │
│  │                                             │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Call Forwarding                            │  │
│  │                                             │  │
│  │  Status: [🔴 Disabled]                      │  │
│  │  Forward to: [+234 809 991 234]            │  │
│  │                                             │  │
│  │  [Enable Forwarding]                        │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Phone Information                          │  │
│  │                                             │  │
│  │  Extension:    1006                         │  │
│  │  DID:          +234 801 234 5678            │  │
│  │  MAC Address:  AA:BB:CC:DD:EE:FF            │  │
│  │  Model:        Yealink T31P                 │  │
│  │  Status:       🟢 Registered                │  │
│  │  Last Seen:    2026-08-20 10:30 AM          │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

### Call Logs (`/dashboard/phones/[id]/calls`)

```
┌─────────────────────────────────────────────────┐
│  Call Logs — Yealink T31P                        │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  📊 This Month                              │  │
│  │                                             │  │
│  │  Total: 156  Inbound: 89  Outbound: 67     │  │
│  │  Answered: 142  Missed: 14                  │  │
│  │  Avg Duration: 3:02                         │  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  Filter: [All ▼] [This Month ▼] [Search...]      │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  Direction │ Number       │ Duration │ Time │  │
│  │  ──────────┼──────────────┼──────────┼─────│  │
│  │  📥 Inbound│ +234809991234│   3:05   │10:30│  │
│  │  📤 Outbound│+234801111234│   1:22   │10:25│  │
│  │  ❌ Missed │ +234805551234│     —    │10:15│  │
│  │  📥 Inbound│ +234803331234│   5:18   │10:10│  │
│  │  📤 Outbound│+234807771234│   0:45   │10:05│  │
│  └─────────────────────────────────────────────┘  │
│                                                   │
│  [← Previous]  Page 1 of 8  [Next →]             │
└─────────────────────────────────────────────────┘
```

### Store (`/store`)

```
┌─────────────────────────────────────────────────┐
│  GramVoice Store                                  │
│                                                   │
│  Step 1: Choose a DID Number                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │ 🇳🇬 208…  │ │ 🇳🇬 208…  │ │ 🇳🇬 208…  │          │
│  │ 5215     │ │ 5216     │ │ 5217     │          │
│  │ ₦2,500/mo│ │ ₦2,500/mo│ │ ₦2,500/mo│          │
│  │ [Select]  │ │ [Select]  │ │ [Select]  │          │
│  └──────────┘ └──────────┘ └──────────┘          │
│                                                   │
│  Step 2: Choose a Phone                           │
│  ┌──────────────────────────────────────────┐    │
│  │  📱 Yealink T31P                         │    │
│  │  Entry Level • 2 SIP Accounts            │    │
│  │  Price: ₦25,000                          │    │
│  │  [Add to Cart]                           │    │
│  └──────────────────────────────────────────┘    │
│  ┌──────────────────────────────────────────┐    │
│  │  📱 Yealink T33G                         │    │
│  │  Mid Range • 4 SIP Accounts              │    │
│  │  Price: ₦35,000                          │    │
│  │  [Add to Cart]                           │    │
│  └──────────────────────────────────────────┘    │
│                                                   │
│  ┌─────────────────────────────────────────────┐  │
│  │  🛒 Your Selection                          │  │
│  │                                             │  │
│  │  DID: +234 801 234 5678         ₦2,500/mo  │  │
│  │  Phone: Yealink T31P            ₦25,000    │  │
│  │  ─────────────────────────────────────────  │  │
│  │  Total: ₦27,500                            │  │
│  │                                             │  │
│  │  [Proceed to Checkout →]                    │  │
│  └─────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

## API Integration

```typescript
// lib/api.ts

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

class ApiClient {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  private async request<T>(path: string, options?: RequestInit): Promise<T> {
    const headers = {
      'Content-Type': 'application/json',
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
      ...options?.headers,
    };

    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  // Phones
  async getPhones() {
    return this.request<Phone[]>('/api/phones');
  }

  async getPhone(id: string) {
    return this.request<Phone>(`/api/phones/${id}`);
  }

  async updateCallerId(phoneId: string, callerId: string) {
    return this.request(`/api/phones/${phoneId}/caller-id`, {
      method: 'POST',
      body: JSON.stringify({ caller_id: callerId }),
    });
  }

  async toggleDnd(phoneId: string, enabled: boolean) {
    return this.request(`/api/phones/${phoneId}/dnd`, {
      method: 'POST',
      body: JSON.stringify({ enabled }),
    });
  }

  async setForwarding(phoneId: string, enabled: boolean, forwardTo?: string) {
    return this.request(`/api/phones/${phoneId}/forward`, {
      method: 'POST',
      body: JSON.stringify({ enabled, forward_to: forwardTo }),
    });
  }

  // Call Logs
  async getCallLogs(phoneId: string, params?: CallLogParams) {
    const query = new URLSearchParams(params as any).toString();
    return this.request<CallLogResponse>(`/api/phones/${phoneId}/calls?${query}`);
  }

  // Orders
  async createOrder(data: CreateOrderRequest) {
    return this.request<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getOrders() {
    return this.request<Order[]>('/api/orders');
  }
}

export const api = new ApiClient();
```

## Custom Hooks

```typescript
// lib/hooks/useCallerId.ts

import { useMutation, useQueryClient } from '@tanstack/query';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export function useUpdateCallerId(phoneId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (callerId: string) => api.updateCallerId(phoneId, callerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phone', phoneId] });
      toast.success('Caller ID updated successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
```

## Development Setup

```bash
# Clone the repo
cd deskphone-frontend

# Install dependencies
npm install

# Copy environment config
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_APP_NAME=GramVoice Deskphone
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxx
```

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start

# Or deploy to Vercel
vercel deploy
```
