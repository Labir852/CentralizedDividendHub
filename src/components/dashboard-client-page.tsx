'use client';

import { useState, useMemo, type ReactNode, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { BarChart, Search, Settings2, TrendingUp, TrendingDown, DollarSign, type LucideIcon, Users, Landmark, FileText, ArrowUp, ArrowDown } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { ScrollArea } from '@/components/ui/scroll-area';

type Metric = {
  id: string;
  title: string;
  value: string;
  change?: string;
  icon: LucideIcon;
};

type ChartDataItem = {
  name: string;
  [key: string]: string | number;
};

type TableDataItem = {
  [key: string]: any;
};

type TableColumn = {
  header: string;
  accessor: string;
  render?: (item: TableDataItem) => ReactNode;
};

type DashboardData = {
  metrics: Omit<Metric, 'icon'> & { icon: string };
  chartData: ChartDataItem[];
  chartConfig: ChartConfig;
  tableData: TableDataItem[];
  tableColumns: Omit<TableColumn, 'render'>[];
};

type DataType = 'issuers' | 'investors' | 'regulators' | 'cmsf';

interface DashboardClientPageProps {
  title: string;
  description: string;
  data: DashboardData;
  searchable?: boolean;
  dataType: DataType;
}

const iconMap: { [key: string]: LucideIcon } = {
  DollarSign,
  Users,
  Landmark,
  FileText,
  ArrowUp,
  ArrowDown,
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
};

export function DashboardClientPage({ title, description, data: rawData, searchable = false, dataType }: DashboardClientPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const data = useMemo(() => {
    const renderFunctions: { [key in DataType]: { [accessor: string]: (item: any) => ReactNode } } = {
        issuers: {
            amount: (item: any) => formatCurrency(item.amount),
            tds: (item: any) => formatCurrency(item.tds),
            status: (item: any) => <Badge variant={item.status === 'Paid' ? 'default' : 'secondary'}>{item.status}</Badge>,
        },
        investors: {
            amount: (item: any) => formatCurrency(item.amount),
            tds: (item: any) => formatCurrency(item.tds),
            status: (item: any) => <Badge variant={item.status === 'Paid' ? 'default' : 'secondary'}>{item.status}</Badge>,
        },
        regulators: {
            status: (item: any) => <Badge variant={item.status === 'Active' ? 'default' : 'destructive'}>{item.status}</Badge>,
        },
        cmsf: {
            amount: (item: any) => formatCurrency(item.amount),
            risk: (item: any) => <Badge variant={item.risk === 'Low' ? 'default' : item.risk === 'Medium' ? 'secondary' : 'destructive'}>{item.risk}</Badge>,
        }
    };

    return {
        ...rawData,
        metrics: rawData.metrics.map(m => ({...m, icon: iconMap[m.icon]})),
        tableColumns: rawData.tableColumns.map(c => ({...c, render: renderFunctions[dataType][c.accessor]}))
    }
  }, [rawData, dataType]);
  
  const initialVisibleMetrics = data.metrics.reduce((acc, metric) => {
    acc[metric.id] = true;
    return acc;
  }, {} as Record<string, boolean>);

  const [visibleMetrics, setVisibleMetrics] = useState<Record<string, boolean>>(initialVisibleMetrics);

  const filteredTableData = useMemo(() => {
    if (!searchable || !searchTerm) {
      return data.tableData;
    }
    return data.tableData.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [data.tableData, searchTerm, searchable]);
  
  const formatCurrencyClient = (value: number) => {
    if (!isClient) {
        return '';
    }
    return formatCurrency(value);
  }

  const clientRenderFunctions: { [key in DataType]: { [accessor: string]: (item: any) => ReactNode } } = {
    issuers: {
        amount: (item: any) => formatCurrencyClient(item.amount),
        tds: (item: any) => formatCurrencyClient(item.tds),
        status: (item: any) => <Badge variant={item.status === 'Paid' ? 'default' : 'secondary'}>{item.status}</Badge>,
    },
    investors: {
        amount: (item: any) => formatCurrencyClient(item.amount),
        tds: (item: any) => formatCurrencyClient(item.tds),
        status: (item: any) => <Badge variant={item.status === 'Paid' ? 'default' : 'secondary'}>{item.status}</Badge>,
    },
    regulators: {
        status: (item: any) => <Badge variant={item.status === 'Active' ? 'default' : 'destructive'}>{item.status}</Badge>,
    },
    cmsf: {
        amount: (item: any) => formatCurrencyClient(item.amount),
        risk: (item: any) => <Badge variant={item.risk === 'Low' ? 'default' : item.risk === 'Medium' ? 'secondary' : 'destructive'}>{item.risk}</Badge>,
    }
  };

  const clientTableColumns = useMemo(() => {
    return rawData.tableColumns.map(c => ({...c, render: clientRenderFunctions[dataType][c.accessor]}))
  }, [rawData.tableColumns, dataType, isClient]);


  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {searchable && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-9 w-full md:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Settings2 className="h-4 w-4" />
                <span className="sr-only">Customize Dashboard</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Toggle Metric Cards</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {data.metrics.map((metric) => (
                <DropdownMenuCheckboxItem
                  key={metric.id}
                  checked={visibleMetrics[metric.id]}
                  onCheckedChange={(checked) =>
                    setVisibleMetrics((prev) => ({ ...prev, [metric.id]: !!checked }))
                  }
                >
                  {metric.title}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {data.metrics
          .filter((metric) => visibleMetrics[metric.id])
          .map((metric) => (
            <Card key={metric.id} className="transition-transform-shadow duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                {metric.icon && <metric.icon className="h-4 w-4 text-muted-foreground" />}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                {metric.change && (
                  <p className={`text-xs ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change} from last month
                  </p>
                )}
              </CardContent>
            </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Financial Overview</CardTitle>
            <CardDescription>A summary of recent financial activity.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={data.chartConfig} className="h-[300px] w-full">
                {isClient ? (
                  <ResponsiveContainer>
                    <BarChart data={data.chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                      <YAxis tickFormatter={(value) => formatCurrency(value as number)} />
                      <RechartsTooltip 
                        cursor={{fill: 'hsl(var(--muted))'}}
                        content={<ChartTooltipContent indicator="dot" formatter={(value, name, props) => {
                            return (
                              <div className="flex flex-col">
                                <span className="font-semibold">{props.payload.name}</span>
                                <span>{`${name}: ${formatCurrencyClient(value as number)}`}</span>
                              </div>
                            );
                          }} />} 
                      />
                      <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <p>Loading chart...</p>
                  </div>
                )}
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle className="font-headline">Detailed Records</CardTitle>
                <CardDescription>A complete list of all records.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ScrollArea className="h-[340px]">
                    <Table>
                        <TableHeader className="sticky top-0 bg-card">
                            <TableRow>
                                {clientTableColumns.map((col) => (
                                    <TableHead key={col.accessor}>{col.header}</TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredTableData.length > 0 ? (
                                filteredTableData.map((row, index) => (
                                    <TableRow key={index}>
                                        {clientTableColumns.map((col) => (
                                            <TableCell key={col.accessor}>
                                                {col.render ? col.render(row) : row[col.accessor]}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={clientTableColumns.length} className="h-24 text-center">
                                        No results found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                 </ScrollArea>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
