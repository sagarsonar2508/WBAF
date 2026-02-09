import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { BookingTable } from '../../components/BookingTable';
import { Booking, bookingService } from '../../services/booking';
import { ToastContainer, toast } from 'react-toastify';
import { Plus } from 'lucide-react';

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    date: '',
    time: '',
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await bookingService.getBookings();
      setBookings(data);
    } catch (error: any) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await bookingService.createBooking(formData);
      toast.success('Booking created! Customer received confirmation.');
      setFormData({ customerName: '', customerPhone: '', date: '', time: '' });
      setShowForm(false);
      fetchBookings();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to create booking');
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (confirm('Are you sure?')) {
      try {
        await bookingService.deleteBooking(id);
        toast.success('Booking deleted');
        fetchBookings();
      } catch (error: any) {
        toast.error('Failed to delete booking');
      }
    }
  };

  if (loading) {
    return <DashboardLayout title="Bookings"><div>Loading...</div></DashboardLayout>;
  }

  return (
    <DashboardLayout title="Bookings">
      <ToastContainer position="bottom-right" />
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Bookings</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            New Booking
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreateBooking} className="card space-y-4">
            <h2 className="text-lg font-bold">Create New Booking</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Name
              </label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                required
                className="input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                WhatsApp Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.customerPhone}
                onChange={(e) =>
                  setFormData({ ...formData, customerPhone: e.target.value })
                }
                required
                className="input w-full"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  required
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  required
                  className="input w-full"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                Create Booking
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="card">
          <BookingTable bookings={bookings} onDelete={handleDeleteBooking} />
        </div>
      </div>
    </DashboardLayout>
  );
}
