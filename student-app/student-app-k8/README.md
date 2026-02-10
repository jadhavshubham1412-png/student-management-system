# Student Management System - Kubernetes Deployment

## 📋 Prerequisites

- Kubernetes cluster (minikube, kind, or cloud provider)
- kubectl configured
- Docker for building images

## 🚀 Deployment Steps

### 1. Build and Push Docker Image

```bash
# Build the Docker image
cd student-app
docker build -t your-registry/student-flask:latest -f docker/Dockerfile .

# Push to your registry (DockerHub, GCR, ECR, etc.)
docker push your-registry/student-flask:latest

# Update the image in flask-deployment.yaml
# Replace 'your-registry/student-flask:latest' with your actual image
```

### 2. Deploy to Kubernetes

```bash
# Navigate to k8s directory
cd student-app-k8

# Create namespace
kubectl apply -f namespaces/student-namespace.yaml

# Create secrets
kubectl apply -f secrets/mysql-secret.yaml

# Create PVC
kubectl apply -f pv-pvc/mysql-pvc.yaml

# Deploy MySQL
kubectl apply -f mysql/mysql-initdb-configmap.yaml
kubectl apply -f mysql/mysql-deployment.yaml
kubectl apply -f mysql/mysql-service.yaml

# Wait for MySQL to be ready
kubectl wait --for=condition=ready pod -l app=mysql -n student-app --timeout=120s

# Deploy Flask application
kubectl apply -f flask/flask-deployment.yaml
kubectl apply -f flask/flask-service.yaml
```

### 3. Access the Application

```bash
# Get the service URL
kubectl get svc -n student-app

# For minikube
minikube service flask-app -n student-app

# For cloud providers, use the LoadBalancer IP
# Access at: http://<EXTERNAL-IP>
```

## 🔍 Verification Commands

```bash
# Check all resources
kubectl get all -n student-app

# Check pod logs
kubectl logs -f deployment/flask-app -n student-app
kubectl logs -f deployment/mysql -n student-app

# Execute into MySQL pod
kubectl exec -it deployment/mysql -n student-app -- mysql -u root -p

# Port forward for local testing
kubectl port-forward svc/flask-app 5000:80 -n student-app
# Access at: http://localhost:5000
```

## 🛠️ Scaling

```bash
# Scale Flask application
kubectl scale deployment flask-app --replicas=5 -n student-app

# Check scaling status
kubectl get pods -n student-app -w
```

## 🗑️ Cleanup

```bash
# Delete all resources
kubectl delete namespace student-app

# Or delete individually
kubectl delete -f flask/
kubectl delete -f mysql/
kubectl delete -f pv-pvc/
kubectl delete -f secrets/
kubectl delete -f namespaces/
```

## 📊 Monitoring

```bash
# Watch pods
kubectl get pods -n student-app -w

# Describe resources
kubectl describe deployment flask-app -n student-app
kubectl describe deployment mysql -n student-app

# Check resource usage
kubectl top pods -n student-app
kubectl top nodes
```

## 🔐 Security Notes

- Change default passwords in `mysql-secret.yaml`
- Use proper RBAC policies
- Enable network policies for pod-to-pod communication
- Use external secrets management (e.g., Sealed Secrets, Vault)

## 🌐 Production Considerations

1. **Ingress Controller**: Add Ingress for proper domain routing
2. **SSL/TLS**: Configure HTTPS with cert-manager
3. **Monitoring**: Deploy Prometheus and Grafana
4. **Logging**: Use EFK stack (Elasticsearch, Fluentd, Kibana)
5. **Backup**: Schedule regular database backups
6. **High Availability**: Use multiple replicas and anti-affinity rules
