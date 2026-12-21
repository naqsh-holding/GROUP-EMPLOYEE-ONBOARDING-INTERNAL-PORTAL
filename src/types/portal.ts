export type AdminPermission = "hr" | "content" | "system";

export type PrototypeSession = {
  employeeId: string;
  authenticated: true;
};

export type OnboardingProgress = {
  currentStep: number;
  completedSteps: number[];
  acknowledgedPolicyIds: string[];
  setupGuideIndex: number;
  policyIndex: number;
  completed: boolean;
};

export type SampleEmployee = {
  employeeId: string;
  fullNameEn: string;
  fullNameAr: string;
  workEmail: string;
  phone: string;
  companyCode: string;
  companyNameEn: string;
  companyNameAr: string;
  departmentCode: string;
  departmentNameEn: string;
  departmentNameAr: string;
  jobTitleEn: string;
  jobTitleAr: string;
  managerNameEn: string;
  managerNameAr: string;
  managerTitleEn: string;
  managerTitleAr: string;
  departmentHeadNameEn: string;
  departmentHeadNameAr: string;
  departmentHeadTitleEn: string;
  departmentHeadTitleAr: string;
  joiningDate: string;
  officeLocationEn: string;
  officeLocationAr: string;
  employeeStatus: string;
  employeeType: string;
  permissions: AdminPermission[];
};
