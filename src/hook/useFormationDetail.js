import { useState } from "react"
import { getFormation } from "../api/formations";
import axios from "axios";

const useFormationDetail = () => {
    const [formation,setFormation] = useState(null);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);

    const fetchFormation = (slug) => {
        const ctr = new AbortController();
        const loadFormation = async () => {
            setStatus('loading')
            try {
                const data = await getFormation(slug, { signal: ctr.signal});
                setFormation(data);
                setStatus('success');
            } catch (e) {
                if (axios.isCancel(e)) return;
                setStatus('error');
                setError(e);
            }
        }

        loadFormation();
        return () => ctr.abort();
    }

    return {
        formation,
        error,
        fetchFormation,
        isIdle: status === "idle",
        isLoading: status === "loading",
        isError: status === "error"
    };
}

export default useFormationDetail;