import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import styled from "styled-components";
import { RiHomeLine } from "react-icons/ri";
import { FaWallet } from "react-icons/fa";
import { MdArticle } from "react-icons/md";
import { AiOutlinePieChart } from "react-icons/ai";
import { BiLogOut } from "react-icons/bi";
import AvatarImage from "../../images/user_empty.png";
import { darkThemeColor } from "../utils";
import axios from 'axios';
import { buildApiUrl } from '../../utils/api';

const COOKIE_MAX_AGE = 60 * 60 * 24;
const LOGGED_USER = "alvin_user";
const LOGGED_TOKEN = "alvin_token";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [displayName, setDisplayName] = useState("Loading ...");
  const [userId, setUserId] = useState(null);
  const [token, setToken] = useState(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  const getCookie = useCallback((name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      const raw = parts.pop().split(";").shift();
      return raw ? raw.trim() : null;
    }
    return null;
  }, []);

  const clearCookie = useCallback((name) => {
    document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
  }, []);

  const setCookie = useCallback((name, value, maxAge = COOKIE_MAX_AGE) => {
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const idFromParams = params.get('id');
    const idFromCookie = getCookie(LOGGED_USER);
    const tokenFromCookie = getCookie(LOGGED_TOKEN);

    if (idFromParams && idFromParams !== idFromCookie) {
      setCookie(LOGGED_USER, idFromParams);
      setUserId(idFromParams);
    } else {
      setUserId(idFromParams || idFromCookie);
    }

    setToken(tokenFromCookie);
    setSessionChecked(true);
  }, [location.search, getCookie, setCookie]);

  useEffect(() => {
    if (!sessionChecked) {
      return;
    }

    if (!token || !userId) {
      clearCookie(LOGGED_TOKEN);
      clearCookie(LOGGED_USER);
      navigate("/signin", { replace: true });
      return;
    }

    axios
      .get(buildApiUrl(`/users/data/${userId}`), {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(function (response) {
        if (response.status === 200) {
          const first = response.data.firstname || "";
          const last = response.data.lastname || "";
          const name = `${first} ${last}`.trim();
          setDisplayName(name || response.data.email || "User");
          setCookie(LOGGED_USER, userId);
        } else {
          clearCookie(LOGGED_TOKEN);
          clearCookie(LOGGED_USER);
          navigate("/signin", { replace: true });
        }
      })
      .catch(function () {
        clearCookie(LOGGED_TOKEN);
        clearCookie(LOGGED_USER);
        navigate("/signin", { replace: true });
      });
  }, [sessionChecked, token, userId, navigate, clearCookie]);

  function goToLandingPage(){
    navigate("/", { replace: true });
  }

  function upload(){
    const activeUser = getCookie(LOGGED_USER);
    if (!activeUser) {
      navigate("/signin", { replace: true });
      return;
    }
    navigate(`/upload?id=${activeUser}`, { replace: true });
  }

  function bills(){
    const activeUser = getCookie(LOGGED_USER);
    if (!activeUser) {
      navigate("/signin", { replace: true });
      return;
    }
    navigate(`/Bills?id=${activeUser}`, { replace: true });
  }

  function trans(){
    const activeUser = getCookie(LOGGED_USER);
    if (!activeUser) {
      navigate("/signin", { replace: true });
      return;
    }
    navigate(`/Transactions?id=${activeUser}`, { replace: true });
  }

  function logout(){
    clearCookie(LOGGED_TOKEN);
    clearCookie(LOGGED_USER);
    setToken(null);
    setUserId(null);
    setDisplayName("Loading ...");
    navigate("/", { replace: true });
  }


  return (
    <Container>
    <ProfileContainer>
      <Avatar src={AvatarImage} />
      <Name>{displayName}</Name>
    </ProfileContainer>
    <LinksContainer>
      <Links>
        <Link onClick={goToLandingPage}>
          <RiHomeLine />
          <h3>Back to Landing Page</h3>
        </Link>
        <Link onClick={bills}>
          <FaWallet />
          <h3>Bills</h3>
        </Link>
        <Link onClick={trans}>
          <MdArticle/>
          <h3>Uploaded Transactions</h3>
        </Link>
        <Link onClick={upload}>
          <AiOutlinePieChart />
          <h3>Upload</h3>
        </Link>
        <Link onClick={logout}>
          <BiLogOut/>
          <h3>Logout</h3>
        </Link>
      </Links>
    </LinksContainer>
  </Container>
  );
}

const Container = styled.div`
  width: 20%;
  height: 100% !important;
  border-radius: 2rem;
  background-color: #091322;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
  @media screen and (min-width: 320px) and (max-width: 1080px) {
    width: 100%;
    height: max-content !important;
  }
`;

const ProfileContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const Avatar = styled.img`
  height: 7rem;
  border-radius: 6rem;
  margin-top: 20%;
`;

const Name = styled.h1`
  color: white;
  font-size: 1.5rem;
  font-weight: 400;
  margin: 0.8rem 0 0.5rem 0;
`;

const LinksContainer = styled.div`
  background-color: ${darkThemeColor};
  height: 100%;
  width: 100%;
  border-radius: 2rem;
`;

const Links = styled.ul`
  list-style-type: none;
  display: flex;
  flex-direction: column;
  padding-top: 2rem;
  height: auto;
`;

const Link = styled.li`
  margin-left: 25%;
  margin-bottom: 2rem;
  display: flex;
  gap: 1rem;
  color: #e4e4e4;
  cursor: pointer;
  h3 {
    font-weight: 300;
  }
  svg {
    font-size: 1.1rem;
    margin-top: 3%;
  }
`;

const ContactContainer = styled.div`
  width: 60%;
  background-color: #091322;
  color: #c4c4c4;
  height: 15%;
  margin: auto auto;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  padding: 1rem;

  a {
    color: white;
    text-decoration: none;
  }

  @media screen and (min-width: 320px) and (max-width: 1080px) {
    margin-bottom: 2rem;
  }
`;

export default Sidebar;