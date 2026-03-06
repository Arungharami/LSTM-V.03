'use client';

import { useState, useEffect } from 'react';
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
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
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
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [filters, setFilters] = useState({
    transactionId: '',
    status: '',
    assignedTo: '',
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredAlerts = alerts.filter((alert) => {
    if (filters.transactionId && !alert.transactionId.toLowerCase().includes(filters.transactionId.toLowerCase())) {
      return false;
    }
    if (filters.status && alert.status !== filters.status) {
      return false;
    }
    if (filters.assignedTo && alert.assignedTo !== filters.assignedTo) {
      return false;
    }
    return true;
  });

  const getAssignee = (userId: string | null) => {
    return mockUsers.find(u => u.id === userId);
  }
  
  const handleStatusChange = (alertId: string, status: 'open' | 'reviewed' | 'dismissed') => {
    setAlerts(currentAlerts =>
      currentAlerts.map(a => (a.id === alertId ? { ...a, status, updatedAt: new Date() } : a))
    );
  };

  const handleAssigneeChange = (alertId: string, userId: string) => {
    setAlerts(currentAlerts =>
      currentAlerts.map(a => (a.id === alertId ? { ...a, assignedTo: userId, updatedAt: new Date() } : a))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fraud Alerts</CardTitle>
        <CardDescription>
          Review and manage automatically generated fraud alerts.
        </CardDescription>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Input 
              placeholder="Filter by Transaction ID..." 
              className="max-w-sm" 
              value={filters.transactionId}
              onChange={(e) => setFilters(prev => ({...prev, transactionId: e.target.value}))}
            />
            <Select
              value={filters.status}
              onValueChange={(value) => setFilters(prev => ({...prev, status: value === 'all' ? '' : value}))}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
             <Select
                value={filters.assignedTo}
                onValueChange={(value) => setFilters(prev => ({...prev, assignedTo: value === 'all' ? '' : value}))}
             >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Assigned to" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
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
            {filteredAlerts.map((alert) => {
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
                  {isClient ? alert.createdAt.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  }) : '...'}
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
                      <DropdownMenuSub>
                          <DropdownMenuSubTrigger>Assign to...</DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                              <DropdownMenuSubContent>
                                  <DropdownMenuRadioGroup
                                      value={alert.assignedTo || ''}
                                      onValueChange={(userId) => handleAssigneeChange(alert.id, userId)}
                                  >
                                      {mockUsers.map(user => (
                                          <DropdownMenuRadioItem key={user.id} value={user.id}>{user.displayName}</DropdownMenuRadioItem>
                                      ))}
                                  </DropdownMenuRadioGroup>
                              </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                      </DropdownMenuSub>
                      <DropdownMenuSub>
                          <DropdownMenuSubTrigger>Change Status</DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                              <DropdownMenuSubContent>
                                  <DropdownMenuRadioGroup
                                      value={alert.status}
                                      onValueChange={(status) => handleStatusChange(alert.id, status as any)}
                                  >
                                      <DropdownMenuRadioItem value="open">Open</DropdownMenuRadioItem>
                                      <DropdownMenuRadioItem value="reviewed">Reviewed</DropdownMenuRadioItem>
                                      <DropdownMenuRadioItem value="dismissed">Dismissed</DropdownMenuRadioItem>
                                  </DropdownMenuRadioGroup>
                              </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                      </DropdownMenuSub>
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
