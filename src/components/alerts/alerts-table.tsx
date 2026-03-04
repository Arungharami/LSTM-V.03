'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import type { Alert } from '@/lib/types';
import { mockAlerts, mockUsers } from '@/lib/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const statusStyles = {
  open: 'text-blue-400 border-blue-500/30 bg-blue-500/20',
  reviewed: 'text-green-400 border-green-500/30 bg-green-500/20',
  dismissed: 'text-gray-400 border-gray-500/30 bg-gray-500/20',
};

export function AlertsTable() {
  const alerts: Alert[] = mockAlerts;
  
  const getAssignee = (userId: string | null) => {
    return mockUsers.find(u => u.id === userId);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fraud Alerts</CardTitle>
        <CardDescription>
          Review and manage automatically generated fraud alerts.
        </CardDescription>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Input placeholder="Filter by Transaction ID..." className="max-w-sm" />
            <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
             <Select>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Assigned to" />
              </SelectTrigger>
              <SelectContent>
                {mockUsers.map(user => (
                  <SelectItem key={user.id} value={user.id}>{user.displayName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead className="text-center">Risk</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((alert) => {
              const assignee = getAssignee(alert.assignedTo);
              return (
              <TableRow key={alert.id}>
                <TableCell className="font-medium">
                  <Link href={`/alerts/${alert.id}`} className="hover:underline">
                    {alert.transactionId}
                  </Link>
                </TableCell>
                <TableCell className="text-center font-mono text-red-400">
                  {alert.fraudProbability.toFixed(2)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn('capitalize', statusStyles[alert.status])}
                  >
                    {alert.status}
                  </Badge>
                </TableCell>
                <TableCell>
                    {assignee ? (
                         <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={assignee.avatarUrl} alt={assignee.displayName} />
                                <AvatarFallback>{assignee.displayName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{assignee.displayName}</span>
                        </div>
                    ) : (
                        <span className="text-muted-foreground">Unassigned</span>
                    )}
                </TableCell>
                <TableCell>
                  {alert.createdAt.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild><Link href={`/alerts/${alert.id}`}>View Details</Link></DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Assign to...</DropdownMenuItem>
                      <DropdownMenuItem>Change Status</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
