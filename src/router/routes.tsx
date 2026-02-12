import { MainLayout } from "@/components/layout/MainLayout";
import { lazy, Suspense } from "react";
import { type RouteObject } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicRoute } from "./PublicRoute";

const AuthPage = lazy(() => import("../pages/AuthPage/AuthPage"));
const DashboardPage = lazy(
  () => import("../pages/DashboardPage/DashboardPage")
);

export const routes: RouteObject[] = [
  {
    path: "/",
    element: (
      <PublicRoute>
        <Suspense fallback={<div>loading</div>}>
          <AuthPage />
        </Suspense>
      </PublicRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <MainLayout>
          <Suspense fallback={<div>loading</div>}>
            <DashboardPage />
          </Suspense>
        </MainLayout>
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<div>loading</div>}>
        <div>Not found</div>
      </Suspense>
    ),
  },
];
