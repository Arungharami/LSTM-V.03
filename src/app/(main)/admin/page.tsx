'use client';

import { PageHeader } from '@/components/shared/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function AdminPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Settings Saved',
      description: 'Global settings have been updated.',
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Admin Settings" />
      <Card>
        <CardHeader>
          <CardTitle>Global Settings</CardTitle>
          <CardDescription>
            Configure system-wide parameters for fraud detection.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid max-w-md gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="fraud-threshold">Fraud Threshold</Label>
              <Input
                id="fraud-threshold"
                type="number"
                defaultValue="0.8"
                step="0.01"
                min="0"
                max="1"
              />
              <p className="text-sm text-muted-foreground">
                Transactions with a fraud probability above this value will
                trigger an alert.
              </p>
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Settings</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
