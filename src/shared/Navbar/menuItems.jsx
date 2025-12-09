import { FileText, DollarSign, CreditCard, Calendar1, Heart, User, } from "lucide-react";
import ContractItem from "./sidebarItems/ContractItem";
import SalaryItem from "./sidebarItems/SalaryItem";
import LoansItem from "./sidebarItems/LoansItem";
import CustodyItem from "./sidebarItems/CustodyItem";
import CalendarItem from "./sidebarItems/CalendarItem";
import InsuranceItem from "./sidebarItems/InsuranceItem";
import FamilyItem from "./sidebarItems/FamilyItem";

export const MenuItems = [
  { id: "contract", title: "معلومات العقد", icon: FileText, component: <ContractItem /> },
  { id: "salary", title: "الراتب", icon: DollarSign, component: <SalaryItem /> },
  { id: "loan", title: "القروض", icon: CreditCard, component: <LoansItem /> },
  { id: "custody", title: "العهدة", icon: FileText, component: <CustodyItem /> },
  { id: "calendar", title: "التقويم", icon: Calendar1, component: <CalendarItem /> },
  { id: "insurance", title: "التأمين الطبي", icon: Heart, component: <InsuranceItem /> },
  { id: "family", title: "معلومات العائلة", icon: User, component: <FamilyItem /> },
];

export default function menuItems() {
  return (
    <>

    </>
  )
}
