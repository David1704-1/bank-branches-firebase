import { getFirestore } from '../config/firebase';
import { BankBranch } from '../types';

const COLLECTION_NAME = 'bankBranches';

const bankBranchConverter = {
  toFirestore(bankBranch: BankBranch): FirebaseFirestore.DocumentData {
    return bankBranch;
  },
  fromFirestore(snapshot: FirebaseFirestore.QueryDocumentSnapshot): BankBranch {
    const data = snapshot.data();
    return {
      id: snapshot.id,
      name: data.name,
      address: data.address,
      city: data.city,
      workingHours: data.workingHours,
      coordinates: data.coordinates,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  },
};

export const BankBranchModel = {
  collection: () =>
    getFirestore()
      .collection(COLLECTION_NAME)
      .withConverter(bankBranchConverter),
  ref: (id: string) =>
    getFirestore()
      .collection(COLLECTION_NAME)
      .doc(id)
      .withConverter(bankBranchConverter),
};
