import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
    loginWithLinkedIn,
  } from "../../redux/features/auth/authSlice";
import { toast } from 'react-toastify';
import Loader from '../../components/global-components/Loader';

const LinkedInCallback = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    const linkedInLogin = async (code) => {
      try {
        await dispatch(
            loginWithLinkedIn({ code })
        );
        navigate("/");
      } catch (error) {
        console.log("Login Failed");
        toast.error("Login Failed");
      }
    };

    if (code) {
        linkedInLogin(code);
    } else {
      console.log("Login Failed");
      toast.error("Login Failed");
    }
  }, [dispatch, navigate]);

  return <div><Loader /></div>;
};

export default LinkedInCallback;