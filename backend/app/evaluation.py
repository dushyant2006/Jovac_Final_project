def precision_at_k(retrieved, relevant, k):

    if k <= 0:
        return 0.0

    selected = retrieved[:k]

    matches = len(
        set(selected) & set(relevant)
    )

    return matches / k


def recall_at_k(retrieved, relevant, k):

    if not relevant:
        return 0.0

    matches = len(
        set(retrieved[:k]) & set(relevant)
    )

    return matches / len(set(relevant))


def f1_score(precision, recall):

    if precision + recall == 0:
        return 0.0

    return (
        2 * precision * recall
        / (precision + recall)
    )


def reciprocal_rank(retrieved, relevant):

    relevant = set(relevant)

    for index, item in enumerate(retrieved, 1):

        if item in relevant:
            return 1 / index

    return 0.0


def evaluate_retrieval(retrieved, relevant, k=5):

    precision = precision_at_k(
        retrieved, relevant, k
    )

    recall = recall_at_k(
        retrieved, relevant, k
    )

    return {
        "precision_at_k": precision,
        "recall_at_k": recall,
        "f1_score": f1_score(precision, recall),
        "reciprocal_rank": reciprocal_rank(
            retrieved, relevant
        )
    }