import { useReducer } from "react";
import CampaignEditForm from "../../components/campaign/CampaignEditForm";
import { initialCampaignCreate, type CampaignCreate } from "../../types/campaign/create";
import { useTranslation } from "react-i18next";

const reducer = (state: CampaignCreate, action: Partial<CampaignCreate>) => {
  return { ...state, ...action };
};

const CampaignEdit = () => {
  const [state, dispatch] = useReducer(reducer, initialCampaignCreate);
  const { t } = useTranslation();

  return (
    <div style={{ padding: 20 }}>
      <h2>{t("campaign.edit")}</h2>

      <CampaignEditForm
        {...state}
        dispatch={dispatch}
        loading={false}
        t={t}
      />
    </div>
  );
};

export default CampaignEdit;