"use client";

import { useState, useRef } from "react";
import { Plus, Search, Filter, Edit, Trash2, X, UploadCloud, ImageIcon } from "lucide-react";
import { Button } from "@/components/admin/ui/Button";
import { Input } from "@/components/admin/ui/Input";
import { Card, CardContent } from "@/components/admin/ui/Card";
import { Badge } from "@/components/admin/ui/Badge";
import { mockCars, Car } from "@/lib/mockData";

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>(mockCars);
  
  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCarId, setEditingCarId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const [advancePayment, setAdvancePayment] = useState("");
  
  // Image states
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setName("");
    setType("");
    setPrice("");
    setAdvancePayment("");
    setPreviewImages([]);
    setEditingCarId(null);
  };

  const openAddModal = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const handleEdit = (car: Car) => {
    setName(car.name);
    setType(car.type || "");
    setPrice(car.pricePerDay.toString());
    setAdvancePayment(car.advancePayment ? car.advancePayment.toString() : "");
    
    // Combine primary image and gallery for preview
    const images = [car.imageUrl];
    if (car.gallery && car.gallery.length > 0) {
      images.push(...car.gallery);
    }
    // Remove duplicates if any
    setPreviewImages(Array.from(new Set(images)));
    
    setEditingCarId(car.id);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Create temporary local URLs for the selected images
    const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
    setPreviewImages(prev => [...prev, ...newPreviews]);
  };

  const removePreviewImage = (indexToRemove: number) => {
    setPreviewImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSaveCar = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Default image if none uploaded
    const defaultImage = "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=600&auto=format&fit=crop";
    const primaryImage = previewImages.length > 0 ? previewImages[0] : defaultImage;
    const galleryImages = previewImages.length > 1 ? previewImages.slice(1) : [];

    const carData: Car = {
      id: editingCarId || `c${Date.now()}`,
      name,
      type,
      imageUrl: primaryImage,
      gallery: galleryImages,
      pricePerDay: Number(price),
      advancePayment: Number(advancePayment),
      status: "Available",
    };

    if (editingCarId) {
      // Update existing
      setCars(cars.map(c => c.id === editingCarId ? carData : c));
    } else {
      // Create new
      setCars([carData, ...cars]);
    }

    setIsFormOpen(false);
    resetForm();
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Fleet Management</h2>
          <p className="text-gray-500 mt-1">Manage your luxury wedding cars inventory.</p>
        </div>
        <Button className="gap-2" onClick={openAddModal}>
          <Plus className="h-4 w-4" />
          Add New Car
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input placeholder="Search cars by name or ID..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cars.map((car) => (
          <Card key={car.id} className="overflow-hidden group flex flex-col h-full animate-scale-in">
            <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={car.imageUrl} 
                alt={car.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                <Badge 
                  variant={
                    car.status === "Available" ? "success" 
                    : car.status === "Rented" ? "warning" 
                    : "destructive"
                  }
                  className="shadow-sm backdrop-blur-md bg-white/90"
                >
                  {car.status}
                </Badge>
                {car.gallery && car.gallery.length > 0 && (
                  <Badge variant="secondary" className="shadow-sm backdrop-blur-md bg-white/90 gap-1 text-[10px]">
                    <ImageIcon className="h-3 w-3" /> +{car.gallery.length}
                  </Badge>
                )}
              </div>
            </div>
            <CardContent className="p-5 flex-1 flex flex-col">
              <div className="flex-1">
                <h3 className="font-serif font-bold text-lg mb-1 truncate">{car.name}</h3>
                <p className="text-gray-500 text-sm">Type: {car.type || "Luxury Sedan"}</p>
                <p className="text-gray-500 text-sm mb-4">Advance: Rs {car.advancePayment || (car.pricePerDay * 0.2)}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[var(--color-gold-dark)] font-medium text-lg">
                    Rs {car.pricePerDay}
                  </span>
                  <span className="text-gray-400 text-sm">/ day</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 gap-2 text-gray-600"
                  onClick={() => handleEdit(car)}
                >
                  <Edit className="h-3 w-3" /> Edit
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-500 hover:bg-red-50 hover:text-red-600"
                  onClick={() => handleDelete(car.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsFormOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 sm:p-8 animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-900">
                {editingCarId ? "Edit Vehicle" : "Add New Vehicle"}
              </h2>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCar} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center justify-between">
                  Vehicle Photos
                  <span className="text-xs text-gray-400 font-normal">{previewImages.length} selected</span>
                </label>
                
                <div 
                  className="border-2 border-dashed border-gray-200 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadCloud className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600 font-medium">Click to upload images</p>
                  <p className="text-xs text-gray-400 mt-1">Select one or more photos</p>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    className="hidden" 
                    multiple 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
                
                {/* Image Previews */}
                {previewImages.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto py-2">
                    {previewImages.map((src, idx) => (
                      <div key={idx} className="relative h-16 w-16 flex-shrink-0 rounded-md overflow-hidden border border-gray-200 group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="Preview" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removePreviewImage(idx)}
                          className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        {idx === 0 && (
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[8px] text-white text-center py-0.5">
                            Cover
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Vehicle Name</label>
                <Input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder="e.g. Mercedes S-Class" 
                  required 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Vehicle Type</label>
                <Input 
                  type="text" 
                  value={type} 
                  onChange={(e) => setType(e.target.value)} 
                  placeholder="e.g. SUV, Luxury Sedan, Vintage" 
                  required 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Day Price (Rs)</label>
                  <Input 
                    type="number" 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    placeholder="1500" 
                    required 
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Advance Payment (Rs)</label>
                  <Input 
                    type="number" 
                    value={advancePayment} 
                    onChange={(e) => setAdvancePayment(e.target.value)} 
                    placeholder="300" 
                    required 
                    min="0"
                  />
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-gray-100 flex justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setIsFormOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingCarId ? "Update Vehicle" : "Save Vehicle"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
