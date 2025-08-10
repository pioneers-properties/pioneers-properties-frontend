import React from 'react';
import Login from '../pages/auth-pages/Login.js';
import Register from '../pages/auth-pages/Register.js';
import Forget from "../pages/auth-pages/Forget.js";
import Reset from "../pages/auth-pages/Reset.js";
import Verify from "../pages/auth-pages/Verify.js";
import LoginWithCode from "../pages/auth-pages/LoginWithCode.js";
import Home from '../pages/main-pages/home/Home.jsx';
import Services from '../pages/main-pages/services/Services.jsx';
import Contact from '../pages/main-pages/contact/Contact.jsx';
import Error from '../pages/main-pages/Error.jsx';
import { Routes, Route } from "react-router-dom";
import UserList from "../pages/dashboard-pages/user-list/UserList.jsx";
import AddProperty from "../pages/dashboard-pages/addProperty/AddProperty.jsx";
import EditProperty from "../pages/dashboard-pages/editProperty/EditProperty.jsx";
import PropertiesDashboard from "../pages/dashboard-pages/properties-dashboard/index.jsx";
import ProjectsDashboard from "../pages/dashboard-pages/projects-dashboard/index.jsx";
import UserProperties from '../pages/user-pages/user-properties/UserProperties.jsx';
import UserProjects from '../pages/user-pages/user-projects/UserProjects.jsx';
import EditProfile from "../components/global-components/profile/EditProfile.js";
import ChangePassword from '../components/global-components/changePassword/ChangePassword.js';
import AddBlog from "../pages/dashboard-pages/addBlog/AddBlog.jsx";
import EditBlog from "../pages/dashboard-pages/editBlog/EditBlog.jsx";
import Blogs from '../pages/main-pages/blogs/Blogs.jsx';
import Blog from '../pages/main-pages/blogs/Blog.jsx';
import DashboardBlogs from '../pages/dashboard-pages/dashboardBlogs/DashboardBlogs.jsx';
import navItems from "../data/global/navItems.js";
import { getItems } from "../data/dashboardItems.js";
import Maintenance from '../pages/main-pages/maintenance/Maintenance.jsx';
import Property from '../pages/main-pages/properties/Property.jsx';
import Properties from '../pages/main-pages/properties/Properties.jsx';
import Projects from '../pages/main-pages/projects/Projects.jsx';
import Project from '../pages/main-pages/projects/Project.jsx';
import EditProject from "../pages/dashboard-pages/editProject/EditProject.jsx";
import Layout from "../components/global-components/layout/Layout.jsx";
import PropertiesOffer from '../components/global-components/properties-offer/PropertiesOffer.jsx';
import CookieConsent from '../components/global-components/cookie-consent/CookieConsent';
import TagsPage from '../pages/main-pages/tags-page/TagsPage';
import LinkedInCallback from '../pages/auth-pages/LinkedInCallback';
import AboutUs from '../pages/main-pages/about-us/AboutUs.jsx';
import PrivacyPolicy from '../pages/main-pages/privacy-policy/PrivacyPolicy.jsx';
import VerifyProperty from '../pages/main-pages/VerifyProperty.js';
import VerifyProject from '../pages/main-pages/VerifyProject.js';
import AddProject from '../pages/dashboard-pages/addProject/AddProject.jsx';
import Videos from '../pages/main-pages/videos/Videos.jsx';
import Video from '../pages/main-pages/videos/Video.jsx';
import VideosDashboard from "../pages/dashboard-pages/videos-dashboard/index.jsx";
import AddVideo from "../pages/dashboard-pages/addVideo/AddVideo.jsx";
import EditVideo from "../pages/dashboard-pages/editVideo/EditVideo.jsx";
import PropertiesOffers from '../pages/main-pages/properties-offers/PropertiesOffers.jsx';
import CheckEmail from '../pages/main-pages/CheckEmail.jsx';
import Developers from '../pages/main-pages/developers/Developers.jsx';
import AddDeveloper from '../pages/dashboard-pages/addDeveloper/AddDeveloper.jsx';
import DevelopersDashboard from '../pages/dashboard-pages/developers-dashboard/index.jsx';
import EditDeveloper from '../pages/dashboard-pages/editDeveloper.js/EditDeveloper.jsx';
import Developer from '../pages/main-pages/developers/Developer.jsx';




const index = ({user}) => {
    const userRole = user?.role; // Assuming user object has a role property
    const dashboardItems = getItems(userRole);
  return(
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/linkedin/callback" element={<LinkedInCallback />} />
      <Route path="/forget" element={<Forget />} />
      <Route path="/resetPassword/:resetToken" element={<Reset />} />
      <Route path="/loginWithCode/:email" element={<LoginWithCode />} />
      <Route path="/check-email" element={<CheckEmail />} />
      <Route
        path="/verify/:verificationToken"
        element={
          <Verify />
        }
      />
      <Route
        path="/verify-property/:verificationToken"
        element={
          <VerifyProperty />
        }
      />
      <Route
        path="/verify-project/:verificationToken"
        element={
          <VerifyProject />
        }
      />
        {/*main*/}
        <Route path='/' element={
          <Layout 
            newShowContainer={<PropertiesOffer />}
            cookiesContainer={<CookieConsent />}
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Home />
          </Layout>
        } />

        <Route path='/about-us' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <AboutUs />
          </Layout>
        } />
  
        <Route path='/contact' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Contact />
          </Layout>
        } />

        <Route path='/services' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Services />
          </Layout>
        } />
        <Route path='/blogs' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Blogs />
          </Layout>
        } />

        <Route path='/privacy-policy' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <PrivacyPolicy />
          </Layout>
        } />
        <Route path='/developers' element={
          <Layout 
            newShowContainer={<PropertiesOffer />}
            cookiesContainer={<CookieConsent />}
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Developers />
          </Layout>
        } />
        <Route
          path="/edit-profile"
          element={<EditProfile />} />
        <Route
        path="/change-password"
        element={<ChangePassword />} />

        <Route path='/projects' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Projects />
          </Layout>
        } />
        <Route path='/properties' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <Properties />
          </Layout>} />
          <Route path='/properties-offers' element={
          <Layout 
            contentClass="side-content"
            headerClass="layout-header"
            Content={navItems}>
            <PropertiesOffers />
          </Layout>} />
            <Route path='/users' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={dashboardItems}>
                <UserList />
              </Layout>} />
              <Route path='/dashboard-blogs' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={dashboardItems}>
                <DashboardBlogs />
              </Layout>} />
            <Route
              path="/add-property"
              element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  Content={dashboardItems}
                >
                  <AddProperty />
                </Layout>
              }
            />
            <Route
              path="/add-developer"
              element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  Content={dashboardItems}
                >
                  <AddDeveloper />
                </Layout>
              }
            />
            <Route
              path="/add-project"
              element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  Content={dashboardItems}
                >
                  <AddProject />
                </Layout>
              }
            />
              <Route
                path="/properties-dashboard"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <PropertiesDashboard />
                  </Layout>} />

              <Route
                path="/developers-dashboard"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <DevelopersDashboard />
                  </Layout>} />
              <Route
                path="/projects-dashboard"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <ProjectsDashboard />
                  </Layout>} />
              <Route
                path="/user-properties"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <UserProperties />
                  </Layout>} />
              <Route
                path="/user-projects"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <UserProjects />
                  </Layout>} />
          <Route
            path="/edit-property/:id"
            element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={dashboardItems}>
                <EditProperty />
              </Layout>} />
              <Route
                path="/edit-developer/:id"
                element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  Content={dashboardItems}>
                  <EditDeveloper />
                </Layout>} />
          <Route
            path="/edit-project/:id"
            element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={dashboardItems}>
                <EditProject />
              </Layout>} />
                <Route
                  path="/add-blog"
                  element={
                    <Layout 
                      contentClass="side-content"
                      headerClass="layout-header"
                      Content={dashboardItems}>
              <AddBlog />
              </Layout>} />
                <Route
                  path="/edit-blog/:id"
                  element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                  <EditBlog />
                  </Layout>} />
              <Route path='/blogs' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={navItems}>
                <Blogs />
              </Layout>
              } />
              <Route path='/blog/:id' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={navItems}>
                <Blog />
              </Layout>
              } />
              <Route
                path="/property/:id"
                element={
                  <Layout
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={navItems}
                  >
                    <Property />
                  </Layout>
                }
              />

              <Route
                path="/developer/:id"
                element={
                  <Layout
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={navItems}
                  >
                    <Developer />
                  </Layout>
                }
              />
            <Route path='/project/:id' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={navItems}>
                <Project />
              </Layout>
              } />
              <Route
                path="/edit-project/:id"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    Content={dashboardItems}>
                    <EditProject />
            </Layout>} />

            <Route path='/videos' element={
            <Layout 
              contentClass="side-content"
              headerClass="layout-header"
              sidebarClass="layout-sidebar"
              Content={navItems}>
              <Videos />
            </Layout>
            } />
            <Route path='/dashboard-videos' element={
            <Layout 
              contentClass="side-content"
              headerClass="layout-header"
              sidebarClass="layout-sidebar"
              Content={dashboardItems}>
              <VideosDashboard />
            </Layout>} />
            <Route
                path="/edit-video/:id"
                element={
                  <Layout 
                    contentClass="side-content"
                    headerClass="layout-header"
                    sidebarClass="layout-sidebar"
                    Content={dashboardItems}>
              <EditVideo />
            </Layout>} />
            <Route
              path="/add-video"
              element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  sidebarClass="layout-sidebar"
                  Content={dashboardItems}>
                  <AddVideo />
              </Layout>} />
                <Route path='/video/:id' element={
                <Layout 
                  contentClass="side-content"
                  headerClass="layout-header"
                  sidebarClass="layout-sidebar"
                  Content={navItems}>
                  <Video />
                </Layout>
                } />
            <Route path='/tags/:tag' element={
              <Layout 
                contentClass="side-content"
                headerClass="layout-header"
                Content={navItems}>
                <TagsPage />
              </Layout>
              } />
      <Route path='*' element={<Error />} />
      <Route path='/maintenance' element={<Maintenance />} />
    </Routes>
  )
}

export default index;