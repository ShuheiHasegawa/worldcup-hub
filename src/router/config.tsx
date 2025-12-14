import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import GroupSchedule from "../pages/group-schedule/page";
import GroupDetails from "../pages/group-details/page";
import Settings from "../pages/settings/page";
import CountryLookup from "../pages/country-lookup/page";
import TeamMembers from "../pages/team-members/page";
import CountryDetails from "../pages/country-details/page";
import DataUpdate from "../pages/data-update/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/groups",
    element: <GroupSchedule />,
  },
  {
    path: "/group/:groupId",
    element: <GroupDetails />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "/country-lookup",
    element: <CountryLookup />,
  },
  {
    path: "/country/:countryId",
    element: <CountryDetails />,
  },
  {
    path: "/team/:teamId",
    element: <TeamMembers />,
  },
  {
    path: "/data-update",
    element: <DataUpdate />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;