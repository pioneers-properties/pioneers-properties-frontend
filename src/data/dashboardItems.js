import React from 'react';
import { LiaBlogSolid } from "react-icons/lia";
import { FaUsers } from "react-icons/fa";
import { MdOutlinePlaylistAdd } from "react-icons/md";
import { AiFillProduct } from "react-icons/ai";


// Function to get items based on user role
export const getItems = (userRole) => {
    const items = [
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 1,
            title: {
                'fr': "Propriétés",
                'de': "Immobilien",
                'zh': "物业",
                'en': "Properties",
                'ar': "العقارات"
            },
            href: "/properties-dashboard",
            icon: <AiFillProduct className='icon' />,
        } : null,
        {
            id: 2,
            title: {
                'fr': "Ajouter une propriété",
                'de': "Eigenschaft hinzufügen",
                'zh': "添加物业",
                'en': "Add Property",
                'ar': "اضافة عقار"
            },
            href: "/add-property",
            icon: <MdOutlinePlaylistAdd className='icon' />,
        },
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 3,
            title: {
                'fr': "Projets",
                'de': "Projekte",
                'zh': "项目",
                'en': "Projects",
                'ar': "المشاريع"
            },
            href: "/projects-dashboard",
            icon: <AiFillProduct className='icon' />,
        } : null,
        {
            id: 4,
            title: {
                'fr': "Ajouter un projet",
                'de': "Projekt hinzufügen",
                'zh': "添加项目",
                'en': "Add Project",
                'ar': "اضافة مشروع"
            },
            href: "/add-project",
            icon: <MdOutlinePlaylistAdd className='icon' />,
        },
        {
            id: 3,
            title: {
                'fr': "Développeurs",
                'de': "Entwickler",
                'zh': "开发者",
                'en': "Developers",
                'ar': "المطورين"
            },
            href: "/developers-dashboard",
            icon: <AiFillProduct className='icon' />,
        },
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 5,
            title: {
                'fr': "Ajouter un développeur",
                'de': "Entwickler hinzufügen",
                'zh': "添加开发者",
                'en': "Add Developer",
                'ar': "اضافة مطور"
            },
            href: "/add-developer",
            icon: <MdOutlinePlaylistAdd className='icon' />,
        } : null,
        userRole === 'seller' || userRole === 'agent' ? {
            id: 6,
            title: {
                'fr': "Propriétés",
                'de': "Immobilien",
                'zh': "物业",
                'en': "Properties",
                'ar': "العقارات"
            },
            href: "/user-properties",
            icon: <AiFillProduct className='icon' />,
        } : null,
        userRole === 'seller' || userRole === 'agent' ? {
            id: 7,
            title: {
                'fr': "Projets",
                'de': "Projekte",
                'zh': "项目",
                'en': "Projects",
                'ar': "المشاريع"
            },
            href: "/user-projects",
            icon: <AiFillProduct className='icon' />,
        } : null,
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 8,
            title: {
                'fr': "Ajouter un blog",
                'de': "Blog hinzufügen",
                'zh': "添加博客",
                'en': "Add Blog",
                'ar': "اضافة مدونة"
            },
            href: "/add-blog",
            icon: <MdOutlinePlaylistAdd className='icon' />,
        } : null,
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 9,
            title: {
                'fr': "Blogs",
                'de': "Blogs",
                'zh': "博客",
                'en': "Blogs",
                'ar': "المدونات"
            },
            href: "/dashboard-blogs",
            icon: <LiaBlogSolid className='icon' />,
        } : null,
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 10,
            title: {
                'fr': "Ajouter une vidéo",
                'de': "Video hinzufügen",
                'zh': "添加视频",
                'en': "Add Video",
                'ar': "اضافة فديو"
            },
            href: "/add-video",
            icon: <MdOutlinePlaylistAdd className='icon' />,
        } : null,
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 11,
            title: {
                'fr': "Vidéos",
                'de': "Videos",
                'zh': "视频",
                'en': "Videos",
                'ar': "الفديوهات"
            },
            href: "/dashboard-videos",
            icon: <LiaBlogSolid className='icon' />,
        } : null,
        userRole === 'admin' || userRole === 'superadmin' || userRole === 'author' ? {
            id: 12,
            title: {
                'fr': "Utilisateurs",
                'de': "Benutzer",
                'zh': "用户",
                'en': "Users",
                'ar': "المستخدمين"
            },
            href: "/users",
            icon: <FaUsers className='icon' />,
        } : null,
    ];

    return items.filter(item => item !== null);
};
