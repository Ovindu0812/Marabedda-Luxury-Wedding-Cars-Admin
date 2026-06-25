import { Plus, Search, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Input } from "@/components/admin/ui/Input";
import { Card, CardContent } from "@/components/admin/ui/Card";
import { Badge } from "@/components/admin/ui/Badge";
import { mockPhotography } from "@/lib/mockData";

export default function PhotographyPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Photography Packages</h2>
          <p className="text-gray-500 mt-1">Manage wedding photography services and portfolios.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Photography
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input placeholder="Search photography packages..." className="pl-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockPhotography.map((photo) => (
          <Card key={photo.id} className="overflow-hidden group flex flex-col h-full">
            <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={photo.imageUrl} 
                alt={photo.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3">
                <Badge 
                  variant={photo.status === "Available" ? "success" : "secondary"}
                  className="shadow-sm backdrop-blur-md bg-white/90"
                >
                  {photo.status}
                </Badge>
              </div>
            </div>
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex-1">
                <h3 className="font-serif font-bold text-lg mb-1">{photo.title}</h3>
                <p className="text-gray-500 text-sm mb-4">By: {photo.photographer}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[var(--color-gold-dark)] font-medium text-lg">
                    Rs {photo.price}
                  </span>
                  <span className="text-gray-400 text-sm">per event</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <Button variant="outline" size="sm" className="flex-1 gap-2 text-gray-600">
                  <Edit className="h-3 w-3" /> Edit
                </Button>
                <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
