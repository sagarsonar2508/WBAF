import client from './api';

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface CreateBookingData {
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  notes?: string;
}

export const bookingService = {
  getBookings: async (status?: string): Promise<Booking[]> => {
    const { data } = await client.get('/bookings', { params: { status } });
    return data.data;
  },

  createBooking: async (booking: CreateBookingData): Promise<Booking> => {
    const { data } = await client.post('/bookings', booking);
    return data.data;
  },

  updateBooking: async (id: string, updates: Partial<Booking>): Promise<Booking> => {
    const { data } = await client.put(`/bookings/${id}`, updates);
    return data.data;
  },

  deleteBooking: async (id: string): Promise<void> => {
    await client.delete(`/bookings/${id}`);
  },
};
