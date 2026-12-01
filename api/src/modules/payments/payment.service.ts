import { pymentCollectionName } from "./payment.model.ts"

const loadAllPayments = async () => {
      const cursor = pymentCollectionName.find();
      const result = await cursor.toArray();
      return result;
}

export default {
    loadAllPayments
}