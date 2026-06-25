import { Button } from "@/components/admin/ui/Button";
import { Input } from "@/components/admin/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/admin/ui/Card";
import { Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Settings</h2>
        <p className="text-gray-500 mt-1">Manage system preferences and company details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Company Information</CardTitle>
          <CardDescription>Update your company details and contact information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Company Name</label>
              <Input defaultValue="Marabedda Luxury Wedding Cars" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <Input type="email" defaultValue="contact@marabedda.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Phone Number</label>
              <Input type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Location</label>
              <Input defaultValue="Colombo, Sri Lanka" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t border-gray-100 mt-6 pt-6">
          <Button className="gap-2 ml-auto">
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Theme & Appearance</CardTitle>
          <CardDescription>Customize the look and feel of your customer-facing site.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Brand Color (Gold Accent)</label>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-md bg-[var(--color-gold)] border border-gray-200"></div>
              <Input className="w-32 font-mono" defaultValue="#C9A84C" />
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700">Typography</label>
            <div className="flex items-center gap-4">
              <select className="h-10 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold-light)] flex-1">
                <option>Playfair Display (Serif)</option>
                <option>Merriweather (Serif)</option>
              </select>
              <select className="h-10 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold-light)] flex-1">
                <option>Inter (Sans-serif)</option>
                <option>Roboto (Sans-serif)</option>
              </select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t border-gray-100 pt-6">
          <Button className="gap-2 ml-auto">
            <Save className="h-4 w-4" /> Save Theme
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
