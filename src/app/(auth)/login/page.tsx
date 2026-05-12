import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Landmark } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <Landmark className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-primary font-headline">AcadeVote AI</span>
          </Link>
          <h1 className="text-2xl font-bold text-primary font-headline">Welcome Back</h1>
          <p className="text-muted-foreground font-body">Sign in to participate in the leadership election</p>
        </div>

        <Card className="shadow-2xl border-none">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl font-headline">Login Credentials</CardTitle>
            <CardDescription className="font-body">Enter your university ID and password</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="id" className="font-medium">University ID / Staff ID</Label>
              <Input id="id" placeholder="ADSU-2023-XXXX" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password font-medium">Password</Label>
              <Input id="password" type="password" className="h-11" />
            </div>
            
            <div className="space-y-3 pt-2">
              <Label className="font-medium text-sm">Account Type</Label>
              <RadioGroup defaultValue="voter" className="flex flex-col space-y-1">
                <div className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-secondary/20 transition-colors cursor-pointer">
                  <RadioGroupItem value="voter" id="voter" />
                  <Label htmlFor="voter" className="flex-1 cursor-pointer font-medium">Voter</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-secondary/20 transition-colors cursor-pointer">
                  <RadioGroupItem value="admin" id="admin" />
                  <Label htmlFor="admin" className="flex-1 cursor-pointer font-medium">Administrator</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button className="w-full h-11 text-base font-semibold" asChild>
              <Link href="/dashboard">Sign In</Link>
            </Button>
            <div className="text-center text-sm font-body">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-primary font-semibold hover:underline">
                Register as a Voter
              </Link>
            </div>
          </CardFooter>
        </Card>
        
        <p className="text-center text-xs text-muted-foreground font-body">
          For technical assistance, please contact the ICT Support Center.
        </p>
      </div>
    </div>
  );
}