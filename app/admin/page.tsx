import { Card, CardContent, CardHeader, CardTitle } from "@/components/admin/ui/Card";
import { Button } from "@/components/admin/ui/Button";
import { Badge } from "@/components/admin/ui/Badge";
import { mockKpiData, mockBookings } from "@/lib/mockData";
import { CalendarCheck, CarFront, DollarSign, Plus, Upload } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back. Here's what's happening today.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:border-[var(--color-gold-light)] transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-sans text-gray-500 group-hover:text-[var(--color-gold)] transition-colors">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-gray-400 group-hover:text-[var(--color-gold)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-serif">{mockKpiData.revenue}</div>
            <p className="text-xs text-gray-400 mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="hover:border-[var(--color-gold-light)] transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-sans text-gray-500 group-hover:text-[var(--color-gold)] transition-colors">
              Bookings
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-gray-400 group-hover:text-[var(--color-gold)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-serif">{mockKpiData.totalBookings}</div>
            <p className="text-xs text-gray-400 mt-1">+8 new this week</p>
          </CardContent>
        </Card>
        <Card className="hover:border-[var(--color-gold-light)] transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-sans text-gray-500 group-hover:text-[var(--color-gold)] transition-colors">
              Available Cars
            </CardTitle>
            <CarFront className="h-4 w-4 text-gray-400 group-hover:text-[var(--color-gold)]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-serif">{mockKpiData.availableCars}</div>
            <p className="text-xs text-gray-400 mt-1">Out of 12 total fleet</p>
          </CardContent>
        </Card>
        <Card className="hover:border-[var(--color-gold-light)] transition-colors group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium font-sans text-gray-500 group-hover:text-[var(--color-gold)] transition-colors">
              Pending Requests
            </CardTitle>
            <div className="h-4 w-4 text-orange-500 rounded-full animate-pulse bg-orange-100 flex items-center justify-center">
              <span className="h-2 w-2 bg-orange-500 rounded-full"></span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-serif">{mockKpiData.pendingRequests}</div>
            <p className="text-xs text-gray-400 mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                  <tr>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Car</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-4 font-medium text-gray-900">{booking.customerName}</td>
                      <td className="px-4 py-4 text-gray-600">{booking.car}</td>
                      <td className="px-4 py-4 text-gray-600">{booking.date}</td>
                      <td className="px-4 py-4">
                        <Badge 
                          variant={
                            booking.status === "Confirmed" ? "success" 
                            : booking.status === "Pending" ? "warning" 
                            : "destructive"
                          }
                        >
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-right font-medium">Rs {booking.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start text-left gap-3 h-12">
              <CalendarCheck className="h-4 w-4 text-[var(--color-gold)]" />
              View Calendar
            </Button>
            <Button variant="outline" className="w-full justify-start text-left gap-3 h-12">
              <CarFront className="h-4 w-4 text-[var(--color-gold)]" />
              Manage Fleet Status
            </Button>
            <div className="pt-4 mt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-3">System Health</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Database</span>
                <span className="text-green-600 font-medium flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-green-500"></span> Online
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
