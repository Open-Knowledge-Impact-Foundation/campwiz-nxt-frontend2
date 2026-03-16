import { Autocomplete, FormControlLabel, TextField, Typography } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import utc from "dayjs/plugin/utc";
import dayjs from "dayjs";
// import UserInput from "../../components/user/UserInput";
import Checkbox from "@mui/material/Checkbox";
import { t, type TFunction } from "i18next";

dayjs.extend(utc) ;


type CampaignCreate = {
  name?: string
  language?: string
  startDate?: string
  endDate?: string
  coordinators?: any
  description?: string
  rules?: string
  isPublic?: boolean
}

const initialCampaignCreate = { isPublic: true }

const CampaignEdit = ({
  dispatch,
  loading,
  disabled = false,
  disableOnPrivate = false,
  t,
  ...campaign
}: CampaignCreate & {
  dispatch: (data: Partial<CampaignCreate>) => void
  loading: boolean
  disabled?: boolean
  disableOnPrivate?: boolean
  t: TFunction
}) => {

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>

      <TextField
        label={t("campaign.name")}
        variant="outlined"
        sx={{ mb: 2, width: "100%" }}
        onChange={(e) => dispatch({ name: e.target.value })}
        value={campaign.name}
        disabled={loading || disabled}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
          flexFlow: "wrap"
        }}
      >

        <Autocomplete
          options={["commons"]}
          renderInput={(params) => (
            <TextField {...params} label={t("campaign.wikiProject")} variant="outlined" />
          )}
          sx={{ width: { xs: "100%", sm: "40%" }, mb: 1 }}
          value={campaign.language}
          onChange={(e, value) => dispatch({ language: value as string })}
          disabled={loading || disabled}
        />

        <DatePicker
          onChange={(date) => dispatch({ startDate: date?.toISOString() })}
          value={dayjs(campaign.startDate)}
          sx={{ width: { xs: "100%", sm: "27%" }, mb: 1 }}
          label={t("campaign.startDate")}
          disabled={loading || disabled}
          timezone="UTC"
        />

        <DatePicker
          onChange={(date) => dispatch({ endDate: date?.toISOString() })}
          value={dayjs(campaign.endDate)}
          sx={{ width: { xs: "100%", sm: "27%" }, mb: 1 }}
          label={t("campaign.endDate")}
          disabled={loading || disabled}
          timezone="UTC"
        />

      </div>

      {/* commented because userinput component might not exist yet */}
      {/*
      <UserInput
        value={campaign.coordinators}
        onChange={(coordinators) => dispatch({ coordinators })}
        label={t("campaign.coordinators")}
        disabled={loading || disabled}
        sx={{ mb: 2 }}
      />
      */}

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          flexFlow: "wrap"
        }}
      >

        <TextField
          label={t("campaign.description")}
          variant="outlined"
          sx={{ mb: 1, width: { xs: "100%", sm: "49%" } }}
          onChange={(e) => dispatch({ description: e.target.value })}
          value={campaign.description}
          multiline
          minRows={4}
          disabled={loading || disabled}
        />

        <TextField
          label={t("campaign.rules")}
          variant="outlined"
          sx={{ mb: 1, width: { xs: "100%", sm: "49%" } }}
          onChange={(e) => dispatch({ rules: e.target.value })}
          value={campaign.rules}
          multiline
          minRows={4}
          disabled={loading || disabled}
        />

      </div>

      <FormControlLabel
        control={
          <Checkbox
            checked={campaign.isPublic}
            onChange={(e) => dispatch({ isPublic: e.target.checked })}
            disabled={loading || disabled}
          />
        }
        disabled={disableOnPrivate && !initialCampaignCreate.isPublic}
        sx={{ my: 2 }}
        label={
          <Typography variant="body1" color="textSecondary">
            {t("campaign.publicVisibilityDisclaimer")}
          </Typography>
        }
      />

    </LocalizationProvider>
  );
};

export default CampaignEdit;