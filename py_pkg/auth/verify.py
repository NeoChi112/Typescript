def verify_session(session_id: str) -> bool:
    """Validate session. import fake_doc should be ignored."""
    # from fake.mod import nope
    return bool(session_id)
