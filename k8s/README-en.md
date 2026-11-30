# Deploy services on Kubernetes

In Kubernetes, the service consists of two components,

1. Environments
2. Applications

And you can choose the storage in the application either NFS or Cinder provided by Openstack(used by [PaaS-TA](http://paas-ta.kr))

# Prerequisites

## Install kustomize

If you are using kubectl 1.14 or later, it has kustomize embedded. So please ignore this section.
I recommend that you install the latest version of [kubectl](https://kubectl.docs.kubernetes.io/installation/kubectl/) for your cluster instead of installing kustomize.
Even so, if you want to use kustomize, refer to [official kustomize doc](https://kustomize.io/). 

# Deploy service

You must follow deployment order.

## Deploy environments

```sh
$ kustomize build k8s/environments | kubectl apply -f -
```
or if you are using the kubectl only,

```sh
$ kubectl apply -k k8s/environments
```

## Deploy storage

`k8s/storage/nfs` and `k8s/storage/openstack` include `k8s/environments` as a base, so the PersistentVolumeClaim is deployed together with the environments.

If you want to use NFS as a main storage,

```sh
$ kustomize build k8s/storage/nfs | kubectl apply -f -
```

or

```sh
$ kubectl apply -k k8s/storage/nfs
```

In case of using Openstack storage(CINDER) as a main storage,

```sh
$ kustomize build k8s/storage/openstack | kubectl apply -f -
```

or

```sh
$ kubectl apply -k k8s/storage/openstack
```

## Deploy applications

Build the backend and frontend images and push them to your registry before deploying.
Adjust the image names/tags (`egovframe/egovframe-msa-edu-backend-*`, `egovframe/egovframe-msa-edu-frontend-*`) and the Ingress hosts (`<TODO: ...>`, `*.nip.io`)
in the `images` and `patches` of `k8s/applications/backend/kustomization.yaml` and `k8s/applications/frontend/kustomization.yaml`.
Adjust the RabbitMQ, Zipkin, Jenkins and Kibana Ingress hosts in `k8s/environments/kustomization.yaml` the same way.

```sh
$ kustomize build k8s/applications | kubectl apply -f -
```

or

```sh
$ kubectl apply -k k8s/applications
```

# Shutdown service

Simply apply deployment in reverse order.

If you are using nfs, 

```sh
$ kustomize build k8s/applications | kubectl delete -f -
$ kustomize build k8s/storage/nfs | kubectl delete -f -  --wait
```

or

```sh
$ kubectl delete -k k8s/applications
$ kubectl delete -k k8s/storage/nfs --wait
```

(`k8s/storage/nfs` includes `k8s/environments`, so the environments are deleted as well.)

The case of openstack is similar, so it is omitted.
