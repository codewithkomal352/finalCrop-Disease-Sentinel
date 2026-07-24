import React, { useMemo } from 'react';
import { useAuth } from '@/lib/auth';
import { useGetDashboardStats, getGetDashboardStatsQueryKey } from '@workspace/api-client-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sprout, AlertCircle, CheckCircle2, Target, Calculator } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'wouter';

export default function Dashboard() {
  const { user } = useAuth();
  const { data: stats, isLoading, error } = useGetDashboardStats({
    query: {
      queryKey: getGetDashboardStatsQueryKey(),
      enabled: !!user
    }
  });

  // Calculate chart data from recent predictions
  const chartData = useMemo(() => {
    if (!stats?.recentPredictions) return [];
    const cropCounts: Record<string, number> = {};
    stats.recentPredictions.forEach(pred => {
      cropCounts[pred.crop] = (cropCounts[pred.crop] || 0) + 1;
    });
    return Object.entries(cropCounts).map(([name, count]) => ({
      name,
      predictions: count
    }));
  }, [stats]);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <h1 className="text-3xl font-serif font-bold text-transparent bg-muted rounded w-64 h-10">Loading</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-card border rounded-xl" />)}
        </div>
        <div className="h-96 bg-card border rounded-xl" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="p-8 text-center bg-destructive/5 border border-destructive/20 rounded-xl text-destructive">
        <AlertCircle className="w-10 h-10 mx-auto mb-4" />
        <h2 className="text-lg font-semibold mb-2">Failed to load dashboard</h2>
        <p>{error?.message || 'An unknown error occurred'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold tracking-tight mb-2">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground text-lg">Here is your farm's recent activity and insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Scans" 
          value={stats.totalPredictions.toString()} 
          icon={Sprout} 
          subtitle="All time disease checks"
        />
        <StatCard 
          title="Diseases Detected" 
          value={stats.diseasesDetected.toString()} 
          icon={AlertCircle} 
          subtitle="Issues needing attention"
          variant="destructive"
        />
        <StatCard 
          title="Healthy Crops" 
          value={stats.healthyCrops.toString()} 
          icon={CheckCircle2} 
          subtitle="Clean bills of health"
          variant="success"
        />
        <StatCard 
          title="Yield Forecasts" 
          value={stats.yieldPredictions.toString()} 
          icon={Calculator} 
          subtitle="Predictions made"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Activity by Crop</CardTitle>
            <CardDescription>Number of disease checks performed per crop type</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} allowDecimals={false} />
                  <Tooltip 
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
                  />
                  <Bar dataKey="predictions" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                No recent data to display
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Average Confidence</CardTitle>
            <CardDescription>AI prediction accuracy</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="hsl(var(--muted))" strokeWidth="12" fill="none" />
                <circle 
                  cx="80" cy="80" r="70" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth="12" 
                  fill="none" 
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - stats.avgConfidence / 100)}`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-bold font-serif tracking-tighter">
                  {stats.avgConfidence.toFixed(1)}<span className="text-2xl text-muted-foreground">%</span>
                </span>
              </div>
            </div>
            <p className="text-sm text-center mt-6 text-muted-foreground max-w-[200px]">
              Our models operate with high certainty across supported crops.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Predictions</CardTitle>
            <CardDescription>Your latest disease scans and their results.</CardDescription>
          </div>
          <Link href="/disease/history" className="text-sm font-medium text-primary hover:underline">
            View All
          </Link>
        </CardHeader>
        <CardContent>
          {stats.recentPredictions.length === 0 ? (
            <div className="text-center py-10 border-2 border-dashed rounded-lg text-muted-foreground">
              <Sprout className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p>No predictions yet.</p>
              <Link href="/disease/detect" className="text-primary hover:underline mt-2 inline-block">Start your first scan</Link>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Crop</TableHead>
                  <TableHead>Disease</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.recentPredictions.map((pred) => (
                  <TableRow key={pred.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell>{new Date(pred.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell className="font-medium">{pred.crop}</TableCell>
                    <TableCell>{pred.disease}</TableCell>
                    <TableCell>
                      <Badge variant={pred.status === 'Healthy' ? 'success' : 'destructive'}>
                        {pred.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, subtitle, variant = 'default' }: any) {
  const isDestructive = variant === 'destructive';
  const isSuccess = variant === 'success';
  
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <Icon className={`w-5 h-5 ${isDestructive ? 'text-destructive' : isSuccess ? 'text-green-600' : 'text-muted-foreground'}`} />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-3xl font-bold font-serif">{value}</div>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}