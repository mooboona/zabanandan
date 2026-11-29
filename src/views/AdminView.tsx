"use client";

// Admin panel (spec 24): config, aggregate user list, health.
// STRICT PRIVACY BOUNDARY: no private educational records are shown or fetched.
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { api, ApiError } from "@/lib/client-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, Database, ShieldCheck, Users } from "lucide-react";

export default function AdminView() {
  const { uiLang, user, navigate } = useApp();
  const t = getDict(uiLang);
  const [config, setConfig] = useState<Record<string, string> | null>(null);
  const [users, setUsers] = useState<{ total: number; active: number; totalEnrollments: number; users: { username: string; displayName: string | null; status: string; role: string; createdAt: string }[] } | null>(null);
  const [health, setHealth] = useState<{ status: string; database: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [c, u, h] = await Promise.all([api.adminConfig(), api.adminUsers(), api.adminHealth()]);
        setConfig(c.config);
        setUsers(u);
        setHealth(h);
      } catch (e) {
        if (e instanceof ApiError && (e.status === 403 || e.status === 401)) setDenied(true);
      }
    })();
  }, []);

  const save = async () => {
    if (!config) return;
    setBusy(true);
    try {
      const res = await api.adminSaveConfig({
        brandName: config.brandName ?? "",
        registrationEnabled: config.registrationEnabled !== "false",
        userCap: Number(config.userCap ?? 10),
      });
      setConfig(res.config);
      toast.success(t.saved);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  if (denied) {
    return (
      <div className="flex-1 w-full max-w-md mx-auto px-4 py-16 text-center space-y-3">
        <ShieldCheck className="h-10 w-10 mx-auto text-muted-foreground" aria-hidden />
        <p className="text-sm text-muted-foreground">{t.adminNoAccess}</p>
        <Button variant="outline" onClick={() => navigate({ name: "dashboard" })}>
          {t.navHome}
        </Button>
      </div>
    );
  }

  if (!config || !users || !health) {
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-2xl mx-auto px-3 sm:px-4 py-5 space-y-4">
      <header className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label={t.navHome} onClick={() => navigate({ name: "dashboard" })}>
          {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
        </Button>
        <h1 className="font-bold">{t.adminTitle}</h1>
        {user?.role === "ADMIN" && <Badge variant="secondary">ADMIN</Badge>}
      </header>

      <p className="text-xs leading-6 text-muted-foreground rounded-lg bg-muted/50 p-3">{t.adminPrivacyNote}</p>

      {/* stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Users className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-xl font-bold">{users.total}</p>
            <p className="text-[11px] text-muted-foreground">{t.adminUsers}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <p className="mt-3 text-xl font-bold">{users.active}</p>
            <p className="text-[11px] text-muted-foreground">فعال</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Database className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-sm font-bold mt-2">{health.database === "connected" ? t.adminDbOk : t.adminDbErr}</p>
          </CardContent>
        </Card>
      </div>

      {/* config */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5 space-y-4">
          <h2 className="font-semibold text-sm">{t.adminSave}</h2>
          <div className="space-y-2">
            <Label htmlFor="brand">{t.adminBrand}</Label>
            <Input id="brand" value={config.brandName ?? ""} onChange={(e) => setConfig({ ...config, brandName: e.target.value })} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="reg">{t.adminRegEnabled}</Label>
            <Switch
              id="reg"
              checked={config.registrationEnabled !== "false"}
              onCheckedChange={(v) => setConfig({ ...config, registrationEnabled: v ? "true" : "false" })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cap">{t.adminCap}</Label>
            <Input
              id="cap"
              type="number"
              min={1}
              max={50}
              dir="ltr"
              value={config.userCap ?? "10"}
              onChange={(e) => setConfig({ ...config, userCap: e.target.value })}
            />
          </div>
          <Button onClick={save} disabled={busy} className="w-full">
            {busy ? t.loading : t.adminSave}
          </Button>
        </CardContent>
      </Card>

      {/* aggregate user list (no private learning data) */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5 space-y-2">
          <h2 className="font-semibold text-sm mb-1">{t.adminUsers}</h2>
          {users.users.map((u) => (
            <div key={u.username} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2">
              <div>
                <p className="text-xs font-medium" dir="ltr">
                  @{u.username} {u.displayName ? `(${u.displayName})` : ""}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {new Date(u.createdAt).toLocaleDateString(uiLang === "fa" ? "fa-IR" : "en-US")}
                </p>
              </div>
              <div className="flex gap-1.5">
                {u.role === "ADMIN" && <Badge variant="secondary" className="text-[10px]">ADMIN</Badge>}
                <Badge variant="outline" className="text-[10px]">{u.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
