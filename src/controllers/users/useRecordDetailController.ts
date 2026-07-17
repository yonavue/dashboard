import { useEffect, useState, useSyncExternalStore } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { recordsService } from "@/api";
import type { RecordDetail } from "@/models/users/record-detail.types";
import { routes } from "@/routes/route-paths";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
  }).format(new Date(`${value}T00:00:00`));
}

type RecordDetailRequestState = {
  resolvedKey: string | null;
  recordDetail: RecordDetail | null;
  loadError: string | null;
};

function useRecordDetailController() {
  const navigate = useNavigate();
  const { id } = useParams();
  const recordsVersion = useSyncExternalStore(
    recordsService.subscribeToRecordsUpdates,
    recordsService.getRecordsVersion,
    recordsService.getRecordsVersion,
  );
  const requestKey = id ? `${id}:${recordsVersion}` : null;
  const [requestState, setRequestState] = useState<RecordDetailRequestState>({
    resolvedKey: null,
    recordDetail: null,
    loadError: null,
  });

  useEffect(() => {
    if (!id || !requestKey) {
      return;
    }

    let isActive = true;

    const loadRecordDetail = async () => {
      try {
        const nextRecordDetail = await recordsService.getRecordDetail(id);

        if (!isActive) {
          return;
        }

        setRequestState({
          resolvedKey: requestKey,
          recordDetail: nextRecordDetail,
          loadError: null,
        });
      } catch (error) {
        if (!isActive) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "No fue posible cargar el detalle del registro.";

        setRequestState({
          resolvedKey: requestKey,
          recordDetail: null,
          loadError: message,
        });
      }
    };

    void loadRecordDetail();

    return () => {
      isActive = false;
    };
  }, [id, requestKey]);

  const isResolved =
    requestKey !== null && requestState.resolvedKey === requestKey;
  const isLoading = requestKey !== null && !isResolved;
  const recordDetail = isResolved ? requestState.recordDetail : null;
  const loadError = isResolved ? requestState.loadError : null;

  const goBack = () => {
    navigate(routes.records.root);
  };

  return {
    recordDetail,
    isLoading,
    loadError,
    isNotFound: !isLoading && !loadError && recordDetail === null,
    formattedDates: recordDetail
      ? {
          createdAt: formatDate(recordDetail.fechaCreacion),
          updatedAt: formatDate(recordDetail.fechaActualizacion),
          lastContactAt: formatDate(recordDetail.fechaUltimoContacto),
        }
      : null,
    goBack,
  };
}

export { useRecordDetailController };
