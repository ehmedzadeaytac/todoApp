import React from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

export default function DeleteModal({ isOpen, toggle, todoText, onConfirm }) {
  return (
    <Modal isOpen={isOpen} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>
        Confirm Delete
      </ModalHeader>
      <ModalBody className="text-center py-4 fs-5">
        Are you sure to delete <strong className="text-danger">"{todoText}"</strong>?
      </ModalBody>
      <ModalFooter className="justify-content-center border-0 gap-3">
        <Button color="danger" className="px-4 py-2" onClick={onConfirm}>
          YES
        </Button>
        <Button color="success" outline className="px-4 py-2" onClick={toggle}>
          NO
        </Button>
      </ModalFooter>
    </Modal>
  );
}