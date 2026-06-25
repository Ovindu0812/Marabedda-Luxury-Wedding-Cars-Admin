import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/admin/ui/Card";
import { mockCars } from "@/lib/mockData";

export default function FleetPage() {
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Fleet Availability</h2>
          <p className="text-gray-500 mt-1">Schedule and track car availability.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            Today
          </Button>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="bg-gray-50/50 border-b border-gray-100">
          <CardTitle className="text-lg">Two-Week Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 font-medium bg-gray-50 sticky left-0 z-10 w-48 border-r border-gray-100">
                  Car
                </th>
                {days.map((day, i) => (
                  <th key={i} className="px-2 py-3 text-center text-xs font-medium text-gray-500 border-r border-gray-50">
                    <div className="flex flex-col">
                      <span>{day.toLocaleDateString("en-US", { weekday: "short" })}</span>
                      <span className="text-gray-900 text-sm mt-1">{day.getDate()}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockCars.map((car) => (
                <tr key={car.id}>
                  <td className="px-4 py-4 font-medium text-gray-900 bg-white sticky left-0 z-10 border-r border-gray-100">
                    {car.name}
                  </td>
                  {days.map((day, i) => {
                    // Randomly assign states for demo purposes
                    const rand = Math.random();
                    let stateClass = "bg-white";
                    if (rand > 0.8) stateClass = "bg-red-50 border-x-4 border-red-500";
                    else if (rand > 0.6) stateClass = "bg-[var(--color-gold-light)]/20 border-x-4 border-[var(--color-gold)]";
                    else if (car.status === "Maintenance" && i < 3) stateClass = "bg-gray-100 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik0tMSwxIGwyLC0yIE0wLDQgbDQsLTQgTTMsNSBsMiwtMiIgc3Ryb2tlPSIjZTllOWU5IiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')]";

                    return (
                      <td key={i} className={`h-16 px-1 py-1 border-r border-gray-50`}>
                        <div className={`w-full h-full rounded-sm ${stateClass} transition-colors hover:opacity-80 cursor-pointer`}></div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
      
      <div className="flex gap-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border border-gray-200 rounded-sm"></div> Available
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[var(--color-gold-light)]/20 border-l-4 border-[var(--color-gold)] rounded-sm"></div> Pending
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-50 border-l-4 border-red-500 rounded-sm"></div> Confirmed
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 rounded-sm"></div> Maintenance
        </div>
      </div>
    </div>
  );
}
