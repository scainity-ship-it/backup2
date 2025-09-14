
"use client";

import {
  Bell,
  Home,
  Users,
  BookOpen,
  CalendarCheck,
  MessageSquare,
  DollarSign,
  Bus,
  Library,
  Briefcase,
  HeartPulse,
  Server,
  BarChart2,
  Shield,
  Settings,
  ChevronsUpDown,
  Dot,
  UserPlus,
  GraduationCap,
  CalendarClock,
  CircleDollarSign,
  BookCheck,
  ClipboardList,
  Heart,
  Building,
  FileCheck2,
  Lock,
  Cpu,
  ChevronUp,
  ChevronDown,
  Fingerprint,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
  SidebarMenuBadge
} from "@/components/ui/sidebar";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLoadingStore } from "@/hooks/use-loading-store";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";


export function AdminSidebar() {
    const pathname = usePathname();
    const { startLoading } = useLoadingStore();
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const { setOpenMobile, isMobile, setOpen, state } = useSidebar();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollUp, setCanScrollUp] = useState(false);

    useEffect(() => {
        const currentTopLevelPath = pathname.split('/')[2];
        if (currentTopLevelPath) {
            setOpenMenu(currentTopLevelPath);
        }
    }, [pathname]);
    
    const checkScrollability = () => {
        const container = scrollContainerRef.current;
        if (container) {
            setCanScrollUp(container.scrollTop > 0);
        }
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            checkScrollability(); // Initial check
            container.addEventListener('scroll', checkScrollability);
            const resizeObserver = new ResizeObserver(checkScrollability);
            resizeObserver.observe(container);

            return () => {
                container.removeEventListener('scroll', checkScrollability);
                resizeObserver.unobserve(container);
            };
        }
    }, [state]); // Re-check when sidebar expands/collapses


    const handleMenuClick = (menuId: string) => {
        if (state === 'collapsed') {
            setOpen(true);
            requestAnimationFrame(() => {
                setOpenMenu(menuId);
            });
        } else {
             setOpenMenu(currentOpenMenu => (currentOpenMenu === menuId ? null : menuId));
        }
    };

    const handleScroll = (direction: 'up' | 'down') => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'up' ? -200 : 200;
            scrollContainerRef.current.scrollBy({ top: scrollAmount, behavior: 'smooth' });
        }
    };

    const handleLinkClick = () => {
        startLoading();
        if (isMobile) {
            setOpenMobile(false);
        }
    };

    const menuItems = [
        { href: "/admin", icon: Home, label: "Home" },
        { 
          id: "user-management",
          label: "User Management", 
          icon: Users,
          subMenus: [
            { href: "/admin/user-management/users", label: "Add/Edit/Remove Users" },
            { href: "/admin/user-management/bulk-import", label: "Bulk Import" },
            { href: "/admin/user-management/roles", label: "Role & Permission Manager" },
            { href: "/admin/user-management/digital-id", label: "Digital ID Generator" },
            { href: "/admin/user-management/visitors", label: "Visitor Management" },
            { href: "/admin/user-management/activity", label: "User Activity Tracker" },
          ]
        },
        { 
          id: "academics",
          label: "Academics", 
          icon: BookOpen,
          badge: true,
          subMenus: [
            { href: "/admin/academics/class-management", label: "Class & Section Manager" },
            { href: "/admin/academics/subjects", label: "Subject & Curriculum" },
            { href: "/admin/academics/timetable", label: "AI Timetable Generator" },
            { href: "/admin/academics/assignments", label: "Assignments & Submissions" },
            { href: "/admin/academics/exams", label: "Exam & Quiz Oversight" },
            { href: "/admin/academics/report-cards", label: "Report Card Approval" },
            { href: "/admin/academics/analytics", label: "Academic Analytics" },
            { href: "/admin/academics/plagiarism", label: "Plagiarism Reports" },
          ]
        },
        { 
          id: "attendance",
          label: "Attendance", 
          icon: CalendarCheck,
          badge: true,
          subMenus: [
            { href: "/admin/attendance/daily", label: "Daily Attendance" },
            { href: "/admin/attendance/rfid-manager", label: "RFID Scan Manager" },
            { href: "/admin/attendance/comparison", label: "Smart Comparison" },
            { href: "/admin/attendance/staff", label: "Staff Attendance" },
            { href: "/admin/attendance/alerts", label: "Absenteeism Alerts" },
            { href: "/admin/attendance/disciplinary", label: "Disciplinary Tracking" },
          ]
        },
        { 
          id: "communication",
          label: "Communication", 
          icon: MessageSquare,
          badge: 3,
          subMenus: [
            { href: "/admin/communication/announcements", label: "Global Announcements" },
            { href: "/admin/communication/messaging", label: "Role-Based Messaging" },
            { href: "/admin/communication/meetings", label: "Meeting Scheduler" },
            { href: "/admin/communication/gallery", label: "Event & Gallery" },
            { href: "/admin/communication/bulletin", label: "Community Bulletin" },
            { href: "/admin/communication/translate", label: "AI Auto-Translate" },
          ]
        },
        { 
          id: "finance",
          label: "Finance", 
          icon: DollarSign,
          badge: true,
          subMenus: [
            { href: "/admin/finance/fee-structure", label: "Fee Structure Manager" },
            { href: "/admin/finance/invoices", label: "Invoices & Receipts" },
            { href: "/admin/finance/dashboard", label: "Fee Collection Dashboard" },
            { href: "/admin/finance/alerts", label: "Overdue Alerts" },
            { href: "/admin/finance/scholarships", label: "Scholarship Management" },
            { href: "/admin/finance/logs", label: "Payment Gateway Logs" },
            { href: "/admin/finance/forecasting", label: "AI Fee Forecasting" },
          ]
        },
        { 
          id: "transport",
          label: "Transport", 
          icon: Bus,
          subMenus: [
            { href: "/admin/transport/tracking", label: "Live GPS Tracking" },
            { href: "/admin/transport/optimization", label: "Route Optimization" },
            { href: "/admin/transport/driver-logs", label: "Driver Attendance" },
            { href: "/admin/transport/vehicle-health", label: "Vehicle Health" },
            { href: "/admin/transport/usage-dashboard", label: "Transport Usage" },
          ]
        },
        { 
          id: "library",
          label: "Library", 
          icon: Library,
          subMenus: [
            { href: "/admin/library/inventory", label: "Inventory & Catalog" },
            { href: "/admin/library/dashboard", label: "Issue/Return Dashboard" },
            { href: "/admin/library/alerts", label: "Due/Fine Alerts" },
            { href: "/admin/library/reports", label: "Digital Library Reports" },
            { href: "/admin/library/recommendations", label: "AI Book Recommendations" },
          ]
        },
        { 
          id: "hr-payroll",
          label: "HR & Payroll", 
          icon: Briefcase,
          badge: true,
          subMenus: [
            { href: "/admin/hr-payroll/staff-profiles", label: "Staff Profiles" },
            { href: "/admin/hr-payroll/leave-attendance", label: "Leave & Attendance" },
            { href: "/admin/hr-payroll/payroll-system", label: "Payroll System" },
            { href: "/admin/hr-payroll/payslip-generator", label: "Payslip Generator" },
            { href: "/admin/hr-payroll/payroll-analytics", label: "Payroll Analytics" },
            { href: "/admin/hr-payroll/ai-recruitment-assistant", label: "AI Recruitment Assistant" },
            { href: "/admin/hr-payroll/training-tracker", label: "Training Tracker" },
          ]
        },
        { 
          id: "health-safety",
          label: "Health & Safety", 
          icon: HeartPulse,
          subMenus: [
            { href: "/admin/health-safety/student-health-records", label: "Student Health Records" },
            { href: "/admin/health-safety/vaccination-logs", label: "Vaccination Logs" },
            { href: "/admin/health-safety/sick-leave-requests", label: "Sick Leave Requests" },
            { href: "/admin/health-safety/emergency-alerts", label: "Emergency Alerts" },
            { href: "/admin/health-safety/incident-reports", label: "Incident Reports" },
            { href: "/admin/health-safety/ai-health-predictions", label: "AI Health Predictions" },
          ]
        },
        { 
          id: "facilities",
          label: "Facilities", 
          icon: Server,
          subMenus: [
            { href: "/admin/facilities/energy-usage-dashboard", label: "Energy Usage Dashboard" },
            { href: "/admin/facilities/room-device-booking", label: "Room & Device Booking" },
            { href: "/admin/facilities/hostel-management", label: "Hostel Management" },
            { href: "/admin/facilities/cafeteria-management", label: "Cafeteria Management" },
            { href: "/admin/facilities/lost-found", label: "Lost & Found" },
          ]
        },
        {
          id: "devices",
          label: "Devices",
          icon: Cpu,
          badge: true,
          subMenus: [
            { href: "/admin/devices/dashboard", label: "Device Dashboard" },
            { href: "/admin/devices/iot-classroom-controls", label: "Classroom Controls" },
            { href: "/admin/devices/add-new-device", label: "Add New Device" },
            { href: "/admin/devices/manage-devices", label: "Manage Devices" },
            { href: "/admin/devices/firmware-ota-updates", label: "Firmware & OTA Updates" },
            { href: "/admin/devices/device-groups", label: "Device Groups & Scenes" },
            { href: "/admin/devices/automation-rules", label: "Automation & Rules" },
          ]
        },
        { 
          id: "reports",
          label: "Reports", 
          icon: BarChart2,
          subMenus: [
            { href: "/admin/reports/attendance-reports", label: "Attendance Reports" },
            { href: "/admin/reports/academic-reports", label: "Academic Reports" },
            { href: "/admin/reports/finance-reports", label: "Finance Reports" },
            { href: "/admin/reports/hr-payroll-reports", label: "HR/Payroll Reports" },
            { href: "/admin/reports/school-wide-dashboards", label: "School-Wide Dashboards" },
            { href: "/admin/reports/ai-meeting-summaries", label: "AI Meeting Summaries" },
            { href: "/admin/reports/custom-report-builder", label: "Custom Report Builder" },
          ]
        },
        { 
          id: "security",
          label: "Security", 
          icon: Shield,
          subMenus: [
            { href: "/admin/security/audit-trail", label: "Audit Trail" },
            { href: "/admin/security/gdpr-ferpa-compliance", label: "GDPR/FERPA Compliance" },
            { href: "/admin/security/ai-anomaly-detector", label: "AI Anomaly Detector" },
            { href: "/admin/security/blockchain-certificates", label: "Blockchain Certificates" },
            { href: "/admin/security/disaster-recovery-mode", label: "Disaster Recovery Mode" },
          ]
        },
        { 
          id: "settings",
          label: "Settings", 
          icon: Settings,
          subMenus: [
            { href: "/admin/settings/general", label: "General" },
            { href: "/admin/settings/account", label: "Account" },
            { href: "/admin/settings/notifications", label: "Notifications" },
            { href: "/admin/settings/billing", label: "Billing" },
            { href: "/admin/settings/api", label: "API & Integrations" },
          ]
        },
    ];
    
  return (
    <Sidebar className="fixed top-16 h-[calc(100vh-theme(spacing.16))]">
      <div className="relative h-full flex flex-col">
        {canScrollUp && (
            <Button variant="ghost" size="icon" className="absolute top-2 left-1/2 -translate-x-1/2 h-8 w-8 z-10 bg-transparent hover:bg-transparent group-data-[state=expanded]:hidden" onClick={() => handleScroll('up')}>
                <ChevronUp className="h-5 w-5"/>
            </Button>
        )}
        <SidebarContent ref={scrollContainerRef} className="h-full">
          <SidebarMenu>
            {menuItems.map((item) => (
              item.subMenus ? (
                <Collapsible key={item.id} open={openMenu === item.id} onOpenChange={() => handleMenuClick(item.id)}>
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          className={cn("w-full justify-start h-auto p-2 gap-2", pathname.startsWith(`/admin/${item.id}`) && "text-primary")}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="group-data-[state=expanded]:inline-flex hidden whitespace-nowrap">{item.label}</span>
                            {item.badge && <SidebarMenuBadge>{typeof item.badge === 'number' ? item.badge : null}</SidebarMenuBadge>}
                            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=expanded]:inline-flex hidden ml-auto data-[state=open]:rotate-180" />
                        </Button>
                    </CollapsibleTrigger>
                  </SidebarMenuItem>
                  <CollapsibleContent className="group-data-[state=expanded]:block hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                    <div className="flex flex-col gap-y-1 py-1 pl-8 text-sm">
                    {item.subMenus.map(subItem => (
                        <Link 
                          href={subItem.href} 
                          key={subItem.label} 
                          onClick={handleLinkClick}
                          className={cn("text-muted-foreground hover:text-foreground whitespace-nowrap rounded-md px-2 py-1 flex items-center", pathname === subItem.href && "text-primary font-semibold bg-primary/10")}>
                          {subItem.label}
                        </Link>
                    ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={item.label}>
                    <Link href={item.href!} onClick={handleLinkClick}>
                        <Button
                          variant="ghost"
                          className={cn("w-full justify-start h-auto p-2 gap-2", pathname === item.href && "text-primary bg-primary/10")}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="group-data-[state=expanded]:inline-flex hidden whitespace-nowrap">{item.label}</span>
                        </Button>
                    </Link>
                </SidebarMenuItem>
              )
            ))}
          </SidebarMenu>
        </SidebarContent>
      </div>
    </Sidebar>
  );
}