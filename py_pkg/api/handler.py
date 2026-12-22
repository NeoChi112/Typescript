from ..auth.verify import verify_session

def handle_request(session_id: str) -> bool:
    return verify_session(session_id)
