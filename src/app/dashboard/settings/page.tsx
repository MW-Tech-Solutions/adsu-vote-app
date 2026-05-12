
'use client';

import { useState } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Settings, User, Bell, Shield, Key, Landmark } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  const { userData, user } = useUser();
  const [isUpdating, setIsUpdating] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">System Settings</h1>
        <p className="text-muted-foreground font-body">Manage your account preferences and security options.</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px] mb-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Alerts</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="system" className="admin-only">System</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Personal Information</CardTitle>
              <CardDescription>Update your display name and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b">
                <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary text-white text-3xl">
                    {userData?.name?.charAt(0) || 'B'}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold">{userData?.name || 'Bilkisu Mohammed'}</h3>
                  <p className="text-sm text-muted-foreground">{userData?.email}</p>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm">Change Photo</Button>
                    <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={userData?.name || 'Bilkisu Mohammed'} />
                </div>
                <div className="space-y-2">
                  <Label>File Number</Label>
                  <Input defaultValue={userData?.fileNumber || 'ADSU/FILE/2024/001'} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue={userData?.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input placeholder="Computer Science" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-secondary/10 flex justify-end">
              <Button disabled={isUpdating}>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Notification Preferences</CardTitle>
              <CardDescription>Control how you receive election updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { title: "Election Starts", desc: "Notify when a new election begins.", icon: Bell },
                { title: "Result Declarations", desc: "Alert when official results are posted.", icon: Shield },
                { title: "Security Alerts", desc: "Critical alerts about account login activity.", icon: Key },
                { title: "Institutional News", desc: "Updates from university leadership.", icon: Landmark }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-4 border-b last:border-0">
                  <div className="flex gap-4">
                    <div className="p-2 bg-secondary/30 rounded-lg">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="font-headline">Password Management</CardTitle>
              <CardDescription>Secure your account with a strong password.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="link" className="text-primary p-0">Forgot current password?</Button>
              <Button>Update Password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
