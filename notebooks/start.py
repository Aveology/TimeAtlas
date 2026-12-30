"""A first look at the atlas with pandas and networkx.

    pip install pandas networkx
    python notebooks/start.py
"""
from pathlib import Path

import networkx as nx
import pandas as pd

DATA = Path(__file__).resolve().parent.parent / "site" / "data"


def load():
    """Every thing, and every link inside and between topics."""
    things = pd.concat([pd.read_csv(f) for f in sorted(DATA.glob("*/entities.csv"))], ignore_index=True)
    links = pd.concat(
        [pd.read_csv(f) for f in [*sorted(DATA.glob("*/links.csv")), DATA / "bridges.csv"]], ignore_index=True
    )
    return things.set_index("id"), links


def graph(things, links):
    g = nx.DiGraph()
    g.add_nodes_from((i, {"name": r["name"], "topic": r["topic"]}) for i, r in things.iterrows())
    g.add_edges_from((r["from"], r["to"], {"kind": r["kind"]}) for _, r in links.iterrows())
    return g


def main():
    things, links = load()
    g = graph(things, links)
    name = things["name"]
    print(f"{len(things):,} things and {len(links):,} links\n")

    print("How much has been checked against a source")
    print(things.groupby("topic")["status"].value_counts().unstack(fill_value=0), "\n")

    print("Artists whose influence reaches furthest (count of everybody downstream)")
    music = nx.DiGraph([(r["from"], r["to"]) for _, r in links[links["kind"] == "influenced"].iterrows()])
    reach = pd.Series({n: len(nx.descendants(music, n)) for n in music}).nlargest(8)
    print(reach.rename(index=name).to_string(), "\n")

    print("Inventions that the most later inventions rest on")
    need = nx.DiGraph([(r["to"], r["from"]) for _, r in links[links["kind"] == "needed"].iterrows()])
    base = pd.Series({n: len(nx.descendants(need, n)) for n in need}).nlargest(8)
    print(base.rename(index=name).to_string(), "\n")

    a, b = "life:trex", "crowns:p.victoria"
    path = nx.shortest_path(g.to_undirected(), a, b)
    print("From T. rex to Queen Victoria:\n  " + "\n  ".join(name[i] for i in path))


if __name__ == "__main__":
    main()
