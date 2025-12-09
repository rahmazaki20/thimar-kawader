import { FaCalendarAlt } from 'react-icons/fa';
import { FiSun, FiClock, FiCheckCircle, FiLogOut, FiAlertCircle } from "react-icons/fi";
import { MdOutlineFingerprint, MdOutlineAttachMoney, MdOutlineWork } from "react-icons/md";
import { FaMoneyBillWave, FaHandshake, FaPlaneDeparture, FaClipboardList } from "react-icons/fa";
import { RiBankFill, RiTicket2Line, RiTaskLine } from "react-icons/ri";
import { AiOutlineFileText } from "react-icons/ai";
import { FcCheckmark } from "react-icons/fc";
import { GiReceiveMoney } from 'react-icons/gi';
import { MdAssignmentTurnedIn } from 'react-icons/md';
import { FaPlane } from 'react-icons/fa';
import { MdAssignment } from 'react-icons/md';
import { FaUserTie } from 'react-icons/fa6';
import { FaChartPie, FaShoppingCart, FaBoxes } from 'react-icons/fa';

export const DataSideBar = [
    {
        title: "طلبات الإجازات والحضور", icon: (<span><FaCalendarAlt className="text-blue-500" /></span>),
        subitems: [
            { title: "طلب إجازة", icon: (<FiSun className=" text-yellow-500" />), path: "New-Leave" },
            { title: "طلب تمديد إجازة", icon: (<FiClock className="text-indigo-500" />), path: "Extension-Leave" },
            { title: "مباشرة العمل بعد الإجازة", icon: (<FiCheckCircle className="text-green-500" />), path: "work-after-leave", },
            { title: "طلب انصراف مبكر", icon: (<FiLogOut className="text-red-500" />), path: "early-departure" },
            { title: "طلب إذن تأخر بالحضور", icon: (<FiAlertCircle className="text-orange-500" />), path: "late-arrival" },
            { title: "طلب تصحيح بصمة", icon: (<MdOutlineFingerprint className="text-purple-500" />), path: "fingerprint-correction", },
        ],
    },
    {
        title: "طلبات مالية وتعويضات", icon: (<span><GiReceiveMoney className="text-yellow-500" /></span>),
        subitems: [
            { title: "طلب سلفة", icon: (<MdOutlineAttachMoney className="text-emerald-500" />), path: "advance-request" },
            { title: "طلب عهدة مالية", icon: (<RiBankFill className="text-blue-700" />), path: "financial-custody" },
            { title: "طلب عهدة غير مالية", icon: (<FaClipboardList className="text-blue-700" />), path: "non-financial-custody", },
            { title: "طلب تعويض مصروفات", icon: (<FaMoneyBillWave className="text-green-600" />), path: "expense-reimbursement", },
            { title: "طلب صرف بدل مهمة عمل", icon: (<MdOutlineWork className="text-teal-600" />), path: "work-mission-allowance", },
            { title: "طلب صرف بدل تذاكر", icon: (<RiTicket2Line className="text-indigo-600" />), path: "ticket-allowance" },
        ],
    },
    {
        title: "طلبات المهام الرسمية",
        icon: (<span><MdAssignment className="text-green-700" /></span>),
        subitems: [
            { title: "تكليف بمهمة عمل", icon: (<span><MdAssignmentTurnedIn className="text-green-500" /></span>), path: "work-mission-assignment", },
            { title: "طلب حجز تذاكر سفر لمهمة عمل", icon: (<span><FaPlane className="text-blue-600" /> </span>), path: "travel-booking", },
            { title: "مباشرة بعد إنهاء مهمة عمل", icon: (<span><FcCheckmark className="text-green-600" /></span>), path: "mission-completion", },
            { title: "طلب تسجيل عمل إضافي", icon: (<span><FiClock className="text-blue-500" /> </span>), path: "overtime-request" },
            { title: "تكليف عمل إضافي", icon: (<span><RiTaskLine className="text-orange-600" /> </span>), path: "overtime-assignment" },
        ],
    },
    {
        title: "الطلبات الإدارية والشخصية",
        icon: (<span><FaUserTie className="text-purple-700" /></span>),
        subitems: [
            { title: "طلب استقالة", icon: (<span><AiOutlineFileText className="text-gray-700" /></span>), path: "resignation" },
            { title: "طلب تأشيرة", icon: (<span><FaPlaneDeparture className="text-blue-500" /></span>), path: "visa-request" },
            { title: "طلب موافقة على تأشيرة", icon: (<span><FiCheckCircle className="text-green-500" /> </span>), path: "visa-approval" },
            { title: "طلب مفتوح", icon: (<span><FaHandshake className="text-gray-500" /></span>), path: "open-request" },
            { title: "طلب تعريف بالراتب", icon: (<span><AiOutlineFileText className="text-gray-500" /></span>), path: "salary-certificate" },

        ],
    },
];

export const ServiceData = [
    { title: "الحسابات", icon: <FaChartPie className="text-blue-600 text-lg" />, path: "https://kawader17.areez.co/web#action=394&model=account.journal&view_type=kanban&cids=1&menu_id=209" },
    { title: "المبيعات", icon: <FaShoppingCart className="text-green-600 text-lg" />, path: "https://kawader17.areez.co/web#action=998&model=sale.order&view_type=list&cids=1&menu_id=721" },
    { title: "المخزون", icon: <FaBoxes className="text-orange-600 text-lg" />, path: "https://kawader17.areez.co/web#action=823&model=stock.picking.type&view_type=kanban&cids=1&menu_id=567" },
];
export default function DataSidebar() {

    return (
        <>

        </>
    )
}


