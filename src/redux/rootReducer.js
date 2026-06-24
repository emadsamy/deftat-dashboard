// ** Reducers Imports
import layout from "./layout";
import navbar from "./navbar";
import auth from "./auth/auth";
import adminData from "./auth/adminData";
import admins from "./admins/admins";
import mainCategories from "./mainCategories/mainCategories";
import subCategories from "./subCategories/subCategories";
import users from "./users/users";
import services from "./services/services";
import tasks from "./tasks/tasks";
import packages from "./packages/packages";
import payments from "./payments/payments";
import helpers from "./helpers/helpers";
import statistics from "./statistics/statistics";
import reviews from "./reviews/reviews";
import configs from "./configurations/configurations";
import packageDurations from "./packageDurations/packageDurations";
import providerContacts from "./providerContacts/providerContacts";
import questions from "./questions/questions";
import contactUs from "./contactUs/contactUs";
import attributes from "./attributes/attributes";
import privacyPolicy from "./privacyPolicy/privacyPolicy";

const rootReducer = {
  navbar,
  layout,
  auth,
  adminData,
  admins,
  mainCategories,
  subCategories,
  users,
  services,
  tasks,
  packages,
  payments,
  helpers,
  statistics,
  reviews,
  configs,
  packageDurations,
  providerContacts,
  questions,
  contactUs,
  attributes,
  privacyPolicy,
};

export default rootReducer;
