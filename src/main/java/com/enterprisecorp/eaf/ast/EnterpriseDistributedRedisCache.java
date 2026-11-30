package com.enterprisecorp.eaf.ast;

import java.util.HashMap;
import java.util.Map;

public class EnterpriseDistributedRedisCache {
    private final Map<String, Integer> clusterStore = new HashMap<>();

    public Integer get(String key) { return clusterStore.get(key); }
    public void put(String key, int value) { clusterStore.put(key, value); }
}
