import { useState } from "react";
import { getFormations } from "../api/formations";

const useFormation = () => {
    const [formations, setFormations] = useState([]);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);

    const fetchFormations = () => {
        const ctr = new AbortController();
        const loadFormation = async () => {
            setStatus("load");
            try {
                const data = await getFormations({ signal: ctr.signal });
                setFormations(data);
                setStatus("success");
            } catch (e) {
                if (axios.isCancel(e)) return;
                setStatus("error");
                setError(e);
            }
        };

        loadFormation();
        return () => ctr.abort();
    };

    return {
        formations,
        error,
        fetchFormations,
        isIdle: status === "idle",
        isLoading: status === "loading",
        isError: status === "error"
    };
};

export default useFormation;
