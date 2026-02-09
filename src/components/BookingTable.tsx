import React from 'react';
import { Booking } from '../services/booking';
import { Trash2, Edit2 } from 'lucide-react';

interface BookingTableProps {
  bookings: Booking[];
  onEdit?: (booking: Booking) => void;
  onDelete?: (id: string) => void;
}

export const BookingTable: React.FC<BookingTableProps> = ({
  bookings,
  onEdit,
  onDelete,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-4 py-2 text-left font-medium text-gray-900">Name</th>
            <th className="px-4 py-2 text-left font-medium text-gray-900">Phone</th>
            <th className="px-4 py-2 text-left font-medium text-gray-900">Date</th>
            <th className="px-4 py-2 text-left font-medium text-gray-900">Time</th>
            <th className="px-4 py-2 text-left font-medium text-gray-900">Status</th>
            <th className="px-4 py-2 text-center font-medium text-gray-900">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3 text-gray-900">{booking.customerName}</td>
              <td className="px-4 py-3 text-gray-600">{booking.customerPhone}</td>
              <td className="px-4 py-3 text-gray-600">{booking.date}</td>
              <td className="px-4 py-3 text-gray-600">{booking.time}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </td>
              <td className="px-4 py-3 flex justify-center gap-2">
                {onEdit && (
                  <button
                    onClick={() => onEdit(booking)}
                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit2 size={16} />
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(booking.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {bookings.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No bookings yet. Time to get your first customer!
        </div>
      )}
    </div>
  );
};
