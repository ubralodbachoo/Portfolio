export interface EducationItem {
    id: string;
    institution: string;
    degree: string;
    field?: string;
    startDate: string;
    endDate: string | "Present";
    status: "completed" | "ongoing";
    description?: string;
    location?: string;
  }
  
  export const education: EducationItem[] = [
    {
      id: "1",
      institution: "ბიზნესის და ტექნოლოგიების უნივერსიტეტი",
      degree: "ბაკალავრი",
      field: "კომპიუტერული მეცნიერება / ინფორმაციული ტექნოლოგიები", // შეგიძლია შეცვალო
      startDate: "2023",
      endDate: "Present",
      status: "ongoing",
      description: "მეორე კურსის სტუდენტი",
      location: "თბილისი, საქართველო",
    },
    {
      id: "2",
      institution: "212 საჯარო სკოლა",
      degree: "საშუალო განათლება",
      startDate: "2011",
      endDate: "2023",
      status: "completed",
      location: "თბილისი, საქართველო",
    },
  ];