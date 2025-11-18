import React, { useMemo, useState } from "react";
import styled from "styled-components";
import axios from 'axios';
import { buildApiUrl } from '../../utils/api';

import Papa from "papaparse";

import { darkThemeColor } from "../utils";

const LOGGED_USER = 'alvin_user';

const getCookieValue = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const raw = parts.pop().split(";").shift();
    return raw ? raw.trim() : null;
  }
  return null;
};

function HeroUpload() {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  const userNummer = useMemo(
    () => urlParams.get('id') || getCookieValue(LOGGED_USER),
    [queryString]
  );
  const [uploadStatus, setUploadStatus] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const changeHandler = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) {
      setUploadStatus({ type: "error", message: "Bitte wählen Sie eine CSV-Datei aus." });
      return;
    }
    if (!userNummer) {
      setUploadStatus({ type: "error", message: "Sitzung abgelaufen. Bitte melden Sie sich erneut an." });
      return;
    }

    setIsUploading(true);
    setUploadStatus(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        const rows = results.data.filter((row) => Object.keys(row).length > 0);

        if (!rows.length) {
          setUploadStatus({ type: "error", message: "Keine gültigen Transaktionsdaten gefunden." });
          setIsUploading(false);
          return;
        }

        const uploads = rows.map((row) => {
          const recipient =
            row.Empfänger ??
            row.Beschreibung ??
            row.Produkt ??
            row.Art ??
            "";

          const rawDate = row.Datum ?? row["Datum des Beginns"] ?? row["Datum des Abschlusses"] ?? null;
          const normalizedDate = rawDate
            ? new Date(rawDate.replace(" ", "T")).toISOString()
            : null;

          const rawAmount = row["Betrag (EUR)"] ?? row.Betrag ?? row["Betrag (Fremdwährung)"] ?? null;
          const normalizedAmount =
            rawAmount !== null && rawAmount !== undefined
              ? parseFloat(rawAmount.toString().replace(",", "."))
              : null;

          return axios.post(buildApiUrl('/transactions/upload'), {
            reciepient: recipient,
            date: normalizedDate,
            amountEur: normalizedAmount,
            userId: userNummer
          });
        });

        Promise.all(uploads)
          .then(() => {
            setUploadStatus({
              type: "success",
              message: `${uploads.length} Transaktion(en) erfolgreich importiert.`,
            });
          })
          .catch((error) => {
            console.error("Upload failed", error);
            setUploadStatus({
              type: "error",
              message: "Fehler beim Import der Transaktionen. Bitte versuchen Sie es erneut.",
            });
          })
          .finally(() => {
            setIsUploading(false);
          });
      },
    });
  };

  return (
    <JoinChannel>
      <CardContent flex={true}>
        <FormContainer>
          <form onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="csvFileInput">CSV hochladen</label>
            <input
              accept=".csv"
              type="file"
              id="csvFileInput"
              name="csvFileInput"
              onChange={changeHandler}
              disabled={isUploading}
            />
          </form>
          {uploadStatus && (
            <StatusMessage status={uploadStatus.type}>
              {uploadStatus.message}
            </StatusMessage>
          )}
        </FormContainer>
      </CardContent>
    </JoinChannel>

  );
}

const CardContent = styled.div`
  margin: 1rem;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media screen and (min-width: 320px) and (max-width: 1080px) {
    flex-direction: column;
    gap: 1rem;
  }
`;
const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  color: white;
  gap: 1rem;
  width: 100%;

  form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  input[type="file"] {
    color: #e4e4e4;
  }
`;

const StatusMessage = styled.div`
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background-color: ${({ status }) =>
    status === "success" ? "rgba(34,197,94,0.2)" : "rgba(248,113,113,0.2)"};
  border: 1px solid
    ${({ status }) =>
      status === "success" ? "rgba(34,197,94,0.6)" : "rgba(248,113,113,0.6)"};
  color: ${({ status }) =>
    status === "success" ? "rgb(187, 247, 208)" : "rgb(254, 226, 226)"};
`;
const JoinChannel = styled.div`
  background-color: ${darkThemeColor};
  height: 50%;
  margin-top: 6.5rem;
  display: flex;
  margin-left: auto;
  margin-right: auto;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  transition: 0.4s ease-in-out;
  width: 60%;
 
  @media screen and (min-width: 320px) and (max-width: 1080px) {
    margin-top: 2rem;
    margin-bottom: 2rem;
    height: max-content;
    width: 80%;
  }
`;

export default HeroUpload;
